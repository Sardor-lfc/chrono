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
                    // Use ./mvnw if Maven Wrapper is present, else 'mvn'
                    sh './mvnw clean install || mvn clean install'
                }
            }
        }

        stage('Build Frontend (Next.js)') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                    sh 'npm run build' // build for production, not 'dev'
                }
            }
        }

        stage('Test') {
            steps {
                echo 'Testing... (add real tests here later)'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying... (add deployment commands here)'
            }
        }
    }
}
