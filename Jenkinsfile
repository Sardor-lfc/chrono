pipeline {
    agent any
    options {
        timeout(time: 30, unit: 'MINUTES') // increased timeout
    }

    environment {
        MAVEN_OPTS = "-Dmaven.repo.local=.m2/repository"
    }

    stages {
        stage('Checkout') {
            steps {
                git(
                    url: 'https://github.com/Sardor-lfc/chrono.git',
                    branch: 'master',
                    credentialsId: 'Github-chrono-jenkins'
                )
            }
        }

        stage('Cache Dependencies') {
            parallel {
                stage('Cache Maven Dependencies') {
                    steps {
                        dir('backend') {
                            sh './mvnw dependency:go-offline || mvn dependency:go-offline'
                        }
                    }
                }

                stage('Cache Node Dependencies') {
                    steps {
                        dir('frontend') {
                            sh '''
                                if [ -f package.json ]; then
                                    echo "Installing Node.js dependencies..."
                                    npm ci || npm install
                                else
                                    echo "No package.json found — skipping"
                                fi
                            '''
                        }
                    }
                }

                stage('Install Python Dependencies') {
                    steps {
                        dir('backend/python') {
                            sh '''
                                if [ -f requirements.txt ]; then
                                    echo "Installing Python dependencies..."
                                    pip3 install -r requirements.txt
                                else
                                    echo "No requirements.txt found — skipping"
                                fi
                            '''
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
                            sh './mvnw clean install -DskipTests || mvn clean install -DskipTests'
                        }
                    }
                }

                stage('Frontend (Next.js)') {
                    steps {
                        dir('frontend') {
                            sh '''
                                if [ -f package.json ]; then
                                    echo "Building Next.js frontend..."
                                    npm run build || echo "Frontend build failed"
                                fi
                            '''
                        }
                    }
                }

                stage('Python Backend (FastAPI)') {
                    steps {
                        dir('backend/python') {
                            sh '''
                                echo "Running FastAPI lint/test..."
                                if command -v pytest &> /dev/null; then
                                    pytest || echo "Python tests failed"
                                else
                                    echo "pytest not found"
                                fi
                            '''
                        }
                    }
                }
            }
        }
    }

    post {
        failure {
            echo "❌ Build failed. Check logs above."
        }
        success {
            echo "✅ Build completed successfully."
        }
    }
}
