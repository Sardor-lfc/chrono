pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git url: 'https://github.com/Sardor-lfc/chrono.git', credentialsId: 'githubtoken'
            }
        }

        stage('Build Backend (Spring Boot)') {
            steps {
                dir('backend') {
                    // Try using Maven Wrapper, else fallback to system Maven
                    sh './mvnw clean install || mvn clean install'
                }
            }
        }

        stage('Build Frontend (Next.js)') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                    sh 'npm run build' // build frontend for production
                }
            }
        }

        stage('Test Backend') {
            steps {
                dir('backend') {
                    // Run tests only
                    sh './mvnw test || mvn test'
                }
            }
        }


        stage('Deploy') {
            steps {
                echo 'Deploying... (add your deploy commands here)'
            }
        }
    }
}
