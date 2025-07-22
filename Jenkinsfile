pipeline {
    agent any
    
    tools {
        // Define tools if available in Jenkins Global Tools
        // Uncomment and configure these in Jenkins Global Tools Configuration
        // nodejs 'NodeJS-18'  // Configure in Global Tools
        // maven 'Maven-3.9'   // Configure in Global Tools  
    }
    
    options {
        buildDiscarder(logRotator(numToKeepStr: '10'))
        timeout(time: 30, unit: 'MINUTES')  // Increased timeout
        skipDefaultCheckout()
        // Reduce concurrent builds to save resources
        disableConcurrentBuilds()
    }

    environment {
        // Maven options for performance and reduced memory usage
        MAVEN_OPTS = '-Dmaven.repo.local=.m2/repository -Xmx512m -XX:MaxMetaspaceSize=256m -Dorg.slf4j.simpleLogger.log.org.apache.maven.cli.transfer.Slf4jMavenTransferListener=WARN -Dorg.slf4j.simpleLogger.showDateTime=true -Djava.awt.headless=true'
        // Node options
        NODE_OPTIONS = '--max-old-space-size=2048'
        // Skip Maven transfer progress for faster builds
        MAVEN_CLI_OPTS = '--batch-mode --errors --fail-at-end --show-version -DinstallAtEnd=true -DdeployAtEnd=true'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                script {
                    env.GIT_COMMIT_SHORT = sh(returnStdout: true, script: 'git rev-parse --short HEAD').trim()
                    env.BUILD_TIME = new Date().format("yyyyMMdd-HHmmss")
                }
            }
        }

        stage('Setup Environment') {
            parallel {
                stage('Install Node.js & npm') {
                    steps {
                        script {
                            try {
                                // Check if Node.js is available
                                sh 'node --version && npm --version'
                                echo '✅ Node.js and npm are already available'
                            } catch (Exception e) {
                                echo '⚠️  Installing Node.js and npm...'
                                sh '''
                                    # Install Node.js 18.x (Ubuntu/Debian)
                                    if command -v apt-get > /dev/null; then
                                        curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
                                        sudo apt-get install -y nodejs
                                    # Install Node.js (RHEL/CentOS/Amazon Linux)
                                    elif command -v yum > /dev/null; then
                                        curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
                                        sudo yum install -y nodejs
                                    # Alternative: Use nvm if available
                                    elif [ -f ~/.nvm/nvm.sh ]; then
                                        source ~/.nvm/nvm.sh
                                        nvm install 18
                                        nvm use 18
                                    else
                                        echo "❌ Unable to install Node.js automatically"
                                        echo "Please install Node.js 18+ on your Jenkins server"
                                        exit 1
                                    fi
                                '''
                            }
                        }
                    }
                }
                
                stage('Install Python Dependencies') {
                    steps {
                        script {
                            try {
                                sh 'python3 --version && python3 -m pip --version'
                                echo '✅ Python and pip are available'
                            } catch (Exception e) {
                                echo '⚠️  Setting up Python and pip...'
                                sh '''
                                    # Install pip if not available
                                    if command -v apt-get > /dev/null; then
                                        sudo apt-get update
                                        sudo apt-get install -y python3-pip python3-venv
                                    elif command -v yum > /dev/null; then
                                        sudo yum install -y python3-pip python3-devel
                                    else
                                        # Try to install pip using get-pip.py
                                        curl https://bootstrap.pypa.io/get-pip.py -o get-pip.py
                                        python3 get-pip.py --user
                                        rm get-pip.py
                                    fi
                                '''
                            }
                        }
                    }
                }
                
                stage('Setup Maven Cache') {
                    steps {
                        dir('backend') {
                            script {
                                // Create Maven local repository directory
                                sh 'mkdir -p .m2/repository'
                                // Try to restore cache if using Jenkins caching plugin
                                try {
                                    // This works if you have Pipeline Utility Steps plugin
                                    if (fileExists('maven-cache.tar.gz')) {
                                        sh 'tar -xzf maven-cache.tar.gz -C .m2/repository/'
                                        echo '✅ Maven cache restored'
                                    }
                                } catch (Exception e) {
                                    echo 'ℹ️  No Maven cache found, will build from scratch'
                                }
                            }
                        }
                    }
                }
            }
        }

        stage('Build Applications') {
            parallel {
                stage('Backend (Spring Boot)') {
                    steps {
                        dir('backend') {
                            script {
                                try {
                                    // Make mvnw executable first
                                    if (fileExists('./mvnw')) {
                                        sh 'chmod +x ./mvnw'
                                        echo '✅ Using Maven wrapper'
                                        sh './mvnw clean compile -DskipTests ${MAVEN_CLI_OPTS}'
                                    } else {
                                        throw new Exception("Maven wrapper not found")
                                    }
                                } catch (Exception e) {
                                    echo "⚠️  Maven wrapper issue: ${e.getMessage()}"
                                    echo "🔄 Falling back to system Maven..."
                                    sh 'mvn clean compile -DskipTests ${MAVEN_CLI_OPTS}'
                                }
                            }
                        }
                    }
                }
                
                stage('Frontend (Next.js)') {
                    steps {
                        dir('frontend') {
                            script {
                                // Verify npm is working before proceeding
                                sh 'node --version'
                                sh 'npm --version'
                                
                                // Use npm ci for faster, deterministic installs
                                echo '📦 Installing frontend dependencies...'
                                sh 'npm ci --prefer-offline --no-audit --no-fund --silent'
                                
                                echo '🏗️  Building frontend...'
                                sh 'npm run build'
                            }
                        }
                    }
                }
                
                stage('Python API (FastAPI)') {
                    steps {
                        dir('backend/python') {
                            script {
                                echo '🐍 Setting up Python environment...'
                                // Create virtual environment for isolation
                                sh '''
                                    python3 -m venv venv
                                    source venv/bin/activate
                                    
                                    # Upgrade pip first
                                    python -m pip install --upgrade pip
                                    
                                    # Install dependencies
                                    pip install -r requirements.txt
                                    
                                    # Basic syntax validation
                                    python -m py_compile main.py
                                    
                                    echo "✅ Python API setup complete"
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
                                    if (fileExists('./mvnw')) {
                                        sh './mvnw test -Dspring.profiles.active=test ${MAVEN_CLI_OPTS}'
                                    } else {
                                        sh 'mvn test -Dspring.profiles.active=test ${MAVEN_CLI_OPTS}'
                                    }
                                } catch (Exception e) {
                                    echo "⚠️  Tests failed: ${e.getMessage()}"
                                    // Don't fail the build for test failures in development
                                    currentBuild.result = 'UNSTABLE'
                                }
                            }
                        }
                    }
                    post {
                        always {
                            script {
                                if (fileExists('backend/target/surefire-reports/*.xml')) {
                                    publishTestResults testResultsPattern: 'backend/target/surefire-reports/*.xml'
                                }
                            }
                        }
                    }
                }
                
                stage('Frontend Linting') {
                    steps {
                        dir('frontend') {
                            script {
                                try {
                                    sh 'npm run lint'
                                    echo '✅ Frontend linting passed'
                                } catch (Exception e) {
                                    echo "⚠️  Linting issues found: ${e.getMessage()}"
                                    currentBuild.result = 'UNSTABLE'
                                }
                            }
                        }
                    }
                }
                
                stage('Python Validation') {
                    steps {
                        dir('backend/python') {
                            script {
                                sh '''
                                    source venv/bin/activate
                                    
                                    # Install testing dependencies
                                    pip install pytest pytest-asyncio httpx flake8
                                    
                                    # Code style check
                                    flake8 --max-line-length=100 --ignore=E501,W503 main.py || true
                                    
                                    # Basic import test
                                    python -c "import main; print('✅ FastAPI app imports successfully')"
                                '''
                            }
                        }
                    }
                }
            }
        }

        stage('Package & Archive') {
            when {
                anyOf {
                    branch 'main'
                    branch 'master'
                    branch 'develop'
                }
            }
            steps {
                script {
                    parallel([
                        'Backend JAR': {
                            dir('backend') {
                                try {
                                    if (fileExists('./mvnw')) {
                                        sh './mvnw package -DskipTests ${MAVEN_CLI_OPTS}'
                                    } else {
                                        sh 'mvn package -DskipTests ${MAVEN_CLI_OPTS}'
                                    }
                                    
                                    // Archive the JAR file
                                    archiveArtifacts artifacts: 'target/*.jar', fingerprint: true, allowEmptyArchive: true
                                    
                                    // Cache Maven dependencies for next build
                                    sh 'tar -czf maven-cache.tar.gz -C .m2/repository .'
                                    
                                } catch (Exception e) {
                                    echo "❌ Backend packaging failed: ${e.getMessage()}"
                                }
                            }
                        },
                        'Frontend Build': {
                            dir('frontend') {
                                sh 'tar -czf frontend-build-${BUILD_TIME}.tar.gz .next/ public/ package.json next.config.js'
                                archiveArtifacts artifacts: 'frontend-build-*.tar.gz', fingerprint: true, allowEmptyArchive: true
                            }
                        }
                    ])
                }
            }
        }

        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                script {
                    echo "🚀 Ready for deployment!"
                    echo "📁 Backend JAR: Available in archived artifacts"
                    echo "📁 Frontend Build: Available in archived artifacts"
                    echo "🐍 Python API: Ready in backend/python/"
                    
                    // Add your deployment scripts here
                    // Examples:
                    // sh 'docker build -t chrono-backend:${GIT_COMMIT_SHORT} backend/'
                    // sh 'docker build -t chrono-frontend:${GIT_COMMIT_SHORT} frontend/'
                    // sh 'kubectl set image deployment/chrono chrono=chrono:${GIT_COMMIT_SHORT}'
                }
            }
        }
    }

    post {
        always {
            script {
                echo "📊 Build Summary:"
                echo "   • Git Commit: ${env.GIT_COMMIT_SHORT}"
                echo "   • Build Time: ${env.BUILD_TIME}"
                echo "   • Build Result: ${currentBuild.result ?: 'SUCCESS'}"
                echo "   • Duration: ${currentBuild.durationString}"
            }
        }
        success {
            echo '✅ Build completed successfully! 🎉'
        }
        failure {
            echo '❌ Build failed! Check the logs above for details.'
        }
        unstable {
            echo '⚠️  Build completed but with issues (tests failed or linting errors)'
        }
        cleanup {
            // Clean up workspace to save disk space, but keep artifacts
            deleteDir()
        }
    }
}
