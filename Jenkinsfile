
pipeline {
    agent any

    tools {
        maven 'mymaven'
    }

    environment {
        APP_NAME = 'beautycare-salon-service'
        IMAGE_TAG = "v${BUILD_NUMBER}"
    }

    stages {

        // STAGE 1: Download source code from GitHub
        stage('Git Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Pavithra6363/beauty-care-salon-service.git'
            }
        }

        // STAGE 2: Compile Java application
        stage('Maven Build') {
            steps {
                sh 'mvn clean compile'
            }
        }

        // STAGE 3: Run unit tests
        stage('Unit Testing') {
            steps {
                sh 'mvn test'
            }
        }

        // STAGE 4: Package Spring Boot application
        stage('Package Application') {
            steps {
                sh 'mvn package -DskipTests'
            }
        }

        // STAGE 5: SonarQube code quality analysis
        stage('SonarQube Analysis') {
            steps {
                withSonarQubeEnv('sonarqube-server') {
                    sh '''
                        mvn sonar:sonar \
                        -Dsonar.projectKey=beautycare-salon-service
                    '''
                }
            }
        }
        
        // STAGE 6: Wait for SonarQube Quality Gate
        stage('Quality Gate') {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                     waitForQualityGate abortPipeline: true
        }
    }
}

        // STAGE 6: Build Docker image
        stage('Docker Build') {
            steps {
                sh '''
                    docker build \
                    -t ${APP_NAME}:${IMAGE_TAG} .
                '''
            }
        }

        // STAGE 7: Trivy security scan
        stage('Trivy Security Scan') {
            steps {
                sh '''
                    trivy image \
                    --exit-code 1 \
                    --severity HIGH,CRITICAL \
                    ${APP_NAME}:${IMAGE_TAG}
                '''
            }
        }

        // STAGE 8: Deploy application using Docker Compose
        stage('Deploy') {
            steps {
                sh 'docker compose up -d --build'
            }
        }
        
    }

    post {
        success {
            echo 'BeautyCare CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'BeautyCare CI/CD Pipeline failed. Check the console output.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
