
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
        timestamps()
    }

    tools {
        maven 'MyMaven'
    }

    environment {
        APP_NAME = 'beautycare-salon-service'
        IMAGE_TAG = "v${BUILD_NUMBER}"
        SONAR_PROJECT_KEY = 'beautycare-salon-service'
    }

    stages {

        // 1. Git Checkout
        stage('Git Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Pavithra6363/beauty-care-salon-service.git'
            }
        }

        // 2. Maven Build
        stage('Maven Build') {
            steps {
                sh 'mvn clean compile'
            }
        }

        // 3. Unit Testing
        stage('Unit Testing') {
            steps {
                sh 'mvn test'
            }
        }

        // 4. Package Application
        stage('Package Application') {
            steps {
                sh 'mvn package -DskipTests'
            }
        }

        // 5. SonarQube Analysis
        stage('SonarQube Analysis') {
            steps {
                withSonarQubeEnv('sonarqube-server') {
                    sh '''
                        mvn org.sonarsource.scanner.maven:sonar-maven-plugin:5.5.0.6356:sonar \
                        -Dsonar.projectKey=${SONAR_PROJECT_KEY}
                    '''
                }
            }
        }

        // 6. Quality Gate
        stage('Quality Gate') {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        // 7. Docker Build
        stage('Docker Build') {
            steps {
                sh '''
                    docker build -t ${APP_NAME}:${IMAGE_TAG} .
                '''
            }
        }

        // 8. Trivy Security Scan
        stage('Trivy Security Scan') {
            steps {
                echo 'Starting Trivy security scan...'

                sh '''
                    docker run --rm \
                      -e DOCKER_HOST=unix:///var/run/docker.sock \
                      -v /var/run/docker.sock:/var/run/docker.sock \
                      -v trivy-cache:/root/.cache/trivy \
                      aquasec/trivy:latest \
                      --timeout 20m \
                      image \
                      --scanners vuln \
                      --exit-code 1 \
                      --severity HIGH,CRITICAL \
                      ${APP_NAME}:${IMAGE_TAG}
                '''
            }
        }

        // 9. Deploy Application
        stage('Deploy') {
            steps {
                echo 'Deploying BeautyCare application...'

                sh '''
                    docker compose up -d
                '''

                echo 'Docker Compose deployment command completed.'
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
