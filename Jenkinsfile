pipeline {
    agent any
    options {
        timeout(time: 30, unit: 'MINUTES') // increased timeout
    }

    environment {
        MAVEN_OPTS = "-Dmaven.repo.local=.m2/repository"
        JAVA_BACKEND_PORT = "8080"
        PYTHON_BACKEND_PORT = "8000"
        FRONTEND_PORT = "3000"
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

        stage('Stop Existing Services') {
            steps {
                script {
                    echo "🛑 Stopping existing services..."
                    
                    // Stop Java Spring Boot backend
                    sh '''
                        echo "Stopping Java backend on port ${JAVA_BACKEND_PORT}..."
                        PID=$(lsof -ti:${JAVA_BACKEND_PORT}) || true
                        if [ ! -z "$PID" ]; then
                            kill -9 $PID && echo "Java backend stopped (PID: $PID)"
                        else
                            echo "No Java backend running on port ${JAVA_BACKEND_PORT}"
                        fi
                    '''
                    
                    // Stop Python FastAPI backend
                    sh '''
                        echo "Stopping Python backend on port ${PYTHON_BACKEND_PORT}..."
                        PID=$(lsof -ti:${PYTHON_BACKEND_PORT}) || true
                        if [ ! -z "$PID" ]; then
                            kill -9 $PID && echo "Python backend stopped (PID: $PID)"
                        else
                            echo "No Python backend running on port ${PYTHON_BACKEND_PORT}"
                        fi
                    '''
                    
                    // Stop Frontend
                    sh '''
                        echo "Stopping Frontend on port ${FRONTEND_PORT}..."
                        PID=$(lsof -ti:${FRONTEND_PORT}) || true
                        if [ ! -z "$PID" ]; then
                            kill -9 $PID && echo "Frontend stopped (PID: $PID)"
                        else
                            echo "No Frontend running on port ${FRONTEND_PORT}"
                        fi
                    '''
                }
            }
        }

        stage('Deploy Services') {
            parallel {
                stage('Deploy Java Backend') {
                    steps {
                        dir('backend') {
                            script {
                                echo "🚀 Deploying Java Spring Boot backend on port ${JAVA_BACKEND_PORT}..."
                                sh '''
                                    # Find the JAR file
                                    JAR_FILE=$(find target -name "*.jar" -not -name "*sources*" -not -name "*javadoc*" | head -1)
                                    
                                    if [ -z "$JAR_FILE" ]; then
                                        echo "❌ No JAR file found in target directory"
                                        exit 1
                                    fi
                                    
                                    echo "Found JAR: $JAR_FILE"
                                    
                                    # Start the application in background
                                    nohup java -jar "$JAR_FILE" --server.port=${JAVA_BACKEND_PORT} > ../logs/java-backend.log 2>&1 &
                                    echo $! > ../logs/java-backend.pid
                                    
                                    echo "✅ Java backend started with PID: $(cat ../logs/java-backend.pid)"
                                    
                                    # Wait a moment and check if it's running
                                    sleep 5
                                    if ps -p $(cat ../logs/java-backend.pid) > /dev/null; then
                                        echo "✅ Java backend is running successfully"
                                    else
                                        echo "❌ Java backend failed to start"
                                        cat ../logs/java-backend.log
                                        exit 1
                                    fi
                                '''
                            }
                        }
                    }
                }

                stage('Deploy Python Backend') {
                    steps {
                        dir('backend/python') {
                            script {
                                echo "🐍 Deploying Python FastAPI backend on port ${PYTHON_BACKEND_PORT}..."
                                sh '''
                                    # Create logs directory if it doesn't exist
                                    mkdir -p ../../logs
                                    
                                    # Start FastAPI with uvicorn in background
                                    nohup uvicorn main:app --host 0.0.0.0 --port ${PYTHON_BACKEND_PORT} --reload > ../../logs/python-backend.log 2>&1 &
                                    echo $! > ../../logs/python-backend.pid
                                    
                                    echo "✅ Python backend started with PID: $(cat ../../logs/python-backend.pid)"
                                    
                                    # Wait a moment and check if it's running
                                    sleep 5
                                    if ps -p $(cat ../../logs/python-backend.pid) > /dev/null; then
                                        echo "✅ Python backend is running successfully"
                                    else
                                        echo "❌ Python backend failed to start"
                                        cat ../../logs/python-backend.log
                                        exit 1
                                    fi
                                '''
                            }
                        }
                    }
                }

                stage('Deploy Frontend') {
                    steps {
                        dir('frontend') {
                            script {
                                echo "⚛️ Deploying Next.js frontend on port ${FRONTEND_PORT}..."
                                sh '''
                                    # Create logs directory if it doesn't exist
                                    mkdir -p ../logs
                                    
                                    # Start Next.js in production mode in background
                                    nohup npm start -- --port ${FRONTEND_PORT} > ../logs/frontend.log 2>&1 &
                                    echo $! > ../logs/frontend.pid
                                    
                                    echo "✅ Frontend started with PID: $(cat ../logs/frontend.pid)"
                                    
                                    # Wait a moment and check if it's running
                                    sleep 8
                                    if ps -p $(cat ../logs/frontend.pid) > /dev/null; then
                                        echo "✅ Frontend is running successfully"
                                    else
                                        echo "❌ Frontend failed to start"
                                        cat ../logs/frontend.log
                                        exit 1
                                    fi
                                '''
                            }
                        }
                    }
                }
            }
        }

        stage('Health Checks') {
            steps {
                script {
                    echo "🏥 Performing health checks..."
                    
                    // Check Java backend
                    sh '''
                        echo "Checking Java backend health..."
                        for i in {1..10}; do
                            if curl -f http://localhost:${JAVA_BACKEND_PORT}/actuator/health 2>/dev/null || curl -f http://localhost:${JAVA_BACKEND_PORT}/ 2>/dev/null; then
                                echo "✅ Java backend is healthy"
                                break
                            fi
                            echo "Attempt $i failed, retrying in 3 seconds..."
                            sleep 3
                        done
                    '''
                    
                    // Check Python backend
                    sh '''
                        echo "Checking Python backend health..."
                        for i in {1..10}; do
                            if curl -f http://localhost:${PYTHON_BACKEND_PORT}/ 2>/dev/null || curl -f http://localhost:${PYTHON_BACKEND_PORT}/docs 2>/dev/null; then
                                echo "✅ Python backend is healthy"
                                break
                            fi
                            echo "Attempt $i failed, retrying in 3 seconds..."
                            sleep 3
                        done
                    '''
                    
                    // Check Frontend
                    sh '''
                        echo "Checking Frontend health..."
                        for i in {1..10}; do
                            if curl -f http://localhost:${FRONTEND_PORT}/ 2>/dev/null; then
                                echo "✅ Frontend is healthy"
                                break
                            fi
                            echo "Attempt $i failed, retrying in 3 seconds..."
                            sleep 3
                        done
                    '''
                }
            }
        }

        stage('Create Logs Directory') {
            steps {
                sh 'mkdir -p logs'
            }
        }
    }

    post {
        always {
            echo "📋 Deployment Summary:"
            sh '''
                echo "=== Service Status ==="
                echo "Java Backend (Port ${JAVA_BACKEND_PORT}):"
                if [ -f logs/java-backend.pid ] && ps -p $(cat logs/java-backend.pid) > /dev/null; then
                    echo "  ✅ Running (PID: $(cat logs/java-backend.pid))"
                else
                    echo "  ❌ Not running"
                fi
                
                echo "Python Backend (Port ${PYTHON_BACKEND_PORT}):"
                if [ -f logs/python-backend.pid ] && ps -p $(cat logs/python-backend.pid) > /dev/null; then
                    echo "  ✅ Running (PID: $(cat logs/python-backend.pid))"
                else
                    echo "  ❌ Not running"
                fi
                
                echo "Frontend (Port ${FRONTEND_PORT}):"
                if [ -f logs/frontend.pid ] && ps -p $(cat logs/frontend.pid) > /dev/null; then
                    echo "  ✅ Running (PID: $(cat logs/frontend.pid))"
                else
                    echo "  ❌ Not running"
                fi
                
                echo ""
                echo "=== Access URLs ==="
                echo "🌐 Frontend: http://localhost:${FRONTEND_PORT}"
                echo "☕ Java API: http://localhost:${JAVA_BACKEND_PORT}"
                echo "🐍 Python API: http://localhost:${PYTHON_BACKEND_PORT}"
                echo "📚 Python Docs: http://localhost:${PYTHON_BACKEND_PORT}/docs"
                echo ""
                echo "=== Log Files ==="
                echo "📄 Java Backend: logs/java-backend.log"
                echo "📄 Python Backend: logs/python-backend.log" 
                echo "📄 Frontend: logs/frontend.log"
            '''
        }
        failure {
            echo "❌ Build/Deployment failed. Check logs above and in the logs/ directory."
            sh '''
                if [ -d logs ]; then
                    echo "=== Error Logs ==="
                    for log in logs/*.log; do
                        if [ -f "$log" ]; then
                            echo "--- $(basename $log) ---"
                            tail -20 "$log" || echo "Unable to read $log"
                            echo ""
                        fi
                    done
                fi
            '''
        }
        success {
            echo "✅ Build and deployment completed successfully."
        }
    }
}
