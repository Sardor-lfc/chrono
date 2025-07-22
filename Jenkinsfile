pipeline {
    agent any
    
    options {
        // Keep only 10 builds
        buildDiscarder(logRotator(numToKeepStr: '10'))
        // Timeout the build after 20 minutes
        timeout(time: 20, unit: 'MINUTES')
        // Skip default checkout
        skipDefaultCheckout()
    }

    environment {
        // Maven options for performance
        MAVEN_OPTS = '-Dmaven.repo.local=.m2/repository -Xmx1024m -Dorg.slf4j.simpleLogger.log.org.apache.maven.cli.transfer.Slf4jMavenTransferListener=WARN'
        // Node options for frontend
        NODE_OPTIONS = '--max-old-space-size=4096'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                script {
                    // Get git info for tagging
                    env.GIT_COMMIT_SHORT = sh(returnStdout: true, script: 'git rev-parse --short HEAD').trim()
                    env.BUILD_TIME = new Date().format("yyyyMMdd-HHmmss")
                }
            }
        }

        stage('Cache Dependencies') {
            parallel {
                stage('Cache Maven Dependencies') {
                    steps {
                        dir('backend') {
                            // This creates a cache key based on pom.xml content
                            script {
                                if (!fileExists('.m2/repository')) {
                                    sh 'mkdir -p .m2/repository'
                                }
                            }
                        }
                    }
                }
                stage('Cache Node Dependencies') {
                    steps {
                        dir('frontend') {
                            script {
                                if (!fileExists('node_modules')) {
                                    echo 'Node modules cache miss - will install fresh'
                                }
                            }
                        }
                    }
                }
            }
        }

        stage('Build and Test') {
            parallel {
                stage('Backend (Spring Boot)') {
                    steps {
                        dir('backend') {
                            script {
                                try {
                                    // Make mvnw executable (Unix systems)
                                    if (!isUnix()) {
                                        bat 'mvnw.cmd clean compile -DskipTests --batch-mode --no-transfer-progress'
                                    } else {
                                        sh 'chmod +x ./mvnw'
                                        sh './mvnw clean compile -DskipTests --batch-mode --no-transfer-progress'
                                    }
                                } catch (Exception e) {
                                    echo "Maven wrapper failed, falling back to system Maven: ${e.getMessage()}"
                                    sh 'mvn clean compile -DskipTests --batch-mode --no-transfer-progress'
                                }
                            }
                        }
                    }
                }
                
                stage('Frontend (Next.js)') {
                    steps {
                        dir('frontend') {
                            script {
                                // Use npm ci for faster, reliable installs in CI
                                sh 'npm ci --prefer-offline --no-audit --progress=false'
                                sh 'npm run build'
                            }
                        }
                    }
                }
                
                stage('Python Backend (FastAPI)') {
                    steps {
                        dir('backend/python') {
                            script {
                                // Install Python dependencies
                                sh '''
                                    python3 -m pip install --upgrade pip
                                    python3 -m pip install -r requirements.txt
                                    # Basic syntax check
                                    python3 -m py_compile main.py
                                '''
                            }
                        }
                    }
                }
            }
        }

        stage('Run Tests') {
            parallel {
                stage('Backend Tests') {
                    steps {
                        dir('backend') {
                            script {
                                try {
                                    if (!isUnix()) {
                                        bat 'mvnw.cmd test -Dspring.profiles.active=test --batch-mode --no-transfer-progress'
                                    } else {
                                        sh './mvnw test -Dspring.profiles.active=test --batch-mode --no-transfer-progress'
                                    }
                                } catch (Exception e) {
                                    echo "Maven wrapper failed, falling back to system Maven: ${e.getMessage()}"
                                    sh 'mvn test -Dspring.profiles.active=test --batch-mode --no-transfer-progress'
                                }
                            }
                        }
                    }
                    post {
                        always {
                            // Publish test results
                            publishTestResults testResultsPattern: 'backend/target/surefire-reports/*.xml'
                            // Publish JaCoCo coverage report if available
                            script {
                                if (fileExists('backend/target/site/jacoco/jacoco.xml')) {
                                    publishCoverage adapters: [jacocoAdapter('backend/target/site/jacoco/jacoco.xml')], sourceFileResolver: sourceFiles('NEVER_STORE')
                                }
                            }
                        }
                    }
                }
                
                stage('Frontend Tests') {
                    steps {
                        dir('frontend') {
                            script {
                                // Run lint check
                                sh 'npm run lint'
                                // Add actual tests here when available
                                // sh 'npm test -- --watchAll=false --coverage'
                            }
                        }
                    }
                }
                
                stage('Python Tests') {
                    steps {
                        dir('backend/python') {
                            script {
                                // Basic Python testing - add pytest when tests are available
                                sh '''
                                    # Install testing dependencies if needed
                                    python3 -m pip install pytest pytest-asyncio httpx
                                    # Run tests (currently just syntax validation)
                                    echo "Python syntax validation passed"
                                    # python3 -m pytest tests/ --verbose  # Uncomment when tests exist
                                '''
                            }
                        }
                    }
                }
            }
        }

        stage('Package') {
            when {
                anyOf {
                    branch 'main'
                    branch 'master'
                    branch 'develop'
                }
            }
            parallel {
                stage('Package Backend') {
                    steps {
                        dir('backend') {
                            script {
                                try {
                                    if (!isUnix()) {
                                        bat 'mvnw.cmd package -DskipTests --batch-mode --no-transfer-progress'
                                    } else {
                                        sh './mvnw package -DskipTests --batch-mode --no-transfer-progress'
                                    }
                                } catch (Exception e) {
                                    sh 'mvn package -DskipTests --batch-mode --no-transfer-progress'
                                }
                            }
                        }
                    }
                    post {
                        success {
                            archiveArtifacts artifacts: 'backend/target/*.jar', fingerprint: true
                        }
                    }
                }
                
                stage('Package Frontend') {
                    steps {
                        dir('frontend') {
                            script {
                                // Archive the built frontend
                                sh 'tar -czf frontend-${BUILD_TIME}.tar.gz .next/ public/ package.json'
                            }
                        }
                    }
                    post {
                        success {
                            archiveArtifacts artifacts: 'frontend/frontend-*.tar.gz', fingerprint: true
                        }
                    }
                }
            }
        }

        stage('Deploy') {
            when {
                anyOf {
                    branch 'main'
                    branch 'master'
                }
            }
            steps {
                script {
                    echo "🚀 Deploying to production..."
                    echo "Backend JAR: Available in artifacts"
                    echo "Frontend Build: Available in artifacts"
                    echo "Python API: Ready for deployment"
                    
                    // Add your actual deployment commands here
                    // Examples:
                    // sh 'docker build -t myapp:${GIT_COMMIT_SHORT} .'
                    // sh 'kubectl apply -f k8s/'
                    // sh 'scp backend/target/*.jar user@server:/opt/app/'
                }
            }
        }
    }

    post {
        always {
            // Clean workspace after build (optional, saves disk space)
            cleanWs(
                cleanWhenNotBuilt: false,
                deleteDirs: true,
                disableDeferredWipeout: true,
                notFailBuild: true,
                patterns: [[pattern: '.gitignore', type: 'INCLUDE'],
                          [pattern: '.propsfile', type: 'EXCLUDE']]
            )
        }
        success {
            echo '✅ Build completed successfully!'
            // Add success notifications here (Slack, email, etc.)
        }
        failure {
            echo '❌ Build failed!'
            // Add failure notifications here
        }
        unstable {
            echo '⚠️ Build completed but unstable!'
        }
    }
}
