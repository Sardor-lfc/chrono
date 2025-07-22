pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git url: 'https://github.com/Sardor-lfc/chrono.git',
                    credentialsId: 'Github-chrono-jenkins' // <-- Add this line
            }
        }

        stage('Build Backend (Spring Boot)') {
            steps {
                dir('backend') {
                    sh './mvnw clean install || mvn clean install'
                }
            }
        }

        stage('Build Frontend (Next.js)') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }

        stage('Test Backend') {
            steps {
                dir('backend') {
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
