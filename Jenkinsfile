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
                    sh './mvn clean install' // Use './mvnw clean install' if wrapper is present
                }
            }
        }

        stage('Build Frontend (Next.js)') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                    sh 'npm run build' // 'npm run dev' is for local dev only
                }
            }
        }

        stage('Test') {
            steps {
                echo 'Testing...' // Replace with real test logic when ready
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying...' // Add real deployment logic here
            }
        }
    }
}
