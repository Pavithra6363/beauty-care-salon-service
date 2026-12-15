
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

        stage('Git Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Pavithra6363/beauty-care-salon-service.git'
            }
        }

        stage('Maven Build') {
            steps {
                sh 'mvn clean compile'
            }
        }

        stage('Unit Testing') {
            steps {
                sh 'mvn test'
            }
        }

        stage('Package Application') {
            steps {
                sh 'mvn package -DskipTests'
            }
        }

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

        stage('Quality Gate') {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        // Terraform stages

        stage('Terraform Init') {
            steps {
                sh '''
                    docker run --rm \
                      -v jenkins_home:/jenkins_home \
                      -v /var/run/docker.sock:/var/run/docker.sock \
                      -w /jenkins_home/workspace/Mydeployment/terraform \
                      beautycare-terraform:v1 \
                      init -input=false
                '''
            }
        }

        stage('Terraform Validate') {
            steps {
                sh '''
                    docker run --rm \
                      -v jenkins_home:/jenkins_home \
                      -v /var/run/docker.sock:/var/run/docker.sock \
                      -w /jenkins_home/workspace/Mydeployment/terraform \
                      beautycare-terraform:v1 \
                      validate
                '''
            }
        }

        stage('Terraform Plan') {
            steps {
                sh '''
                    docker run --rm \
                      -v jenkins_home:/jenkins_home \
                      -v /var/run/docker.sock:/var/run/docker.sock \
                      -w /jenkins_home/workspace/Mydeployment/terraform \
                      beautycare-terraform:v1 \
                      plan -input=false -var-file=development.tfvars
                '''
            }
        }

        // Docker stages

        stage('Docker Build') {
            steps {
                sh '''
                    docker build -t ${APP_NAME}:${IMAGE_TAG} .
                '''
            }
        }

        stage('Trivy Security Scan') {
            steps {
                echo 'Starting Trivy security scan...'

                sh '''
                    docker run --rm \
                      -v /var/run/docker.sock:/var/run/docker.sock \
                      -v trivy-cache:/root/.cache/trivy \
                      aquasec/trivy:latest \
                      image \
                      --timeout 30m \
                      --parallel 1 \
                      --scanners vuln \
                      --exit-code 1 \
                      --severity HIGH,CRITICAL \
                      ${APP_NAME}:${IMAGE_TAG}
                '''
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker compose -p beautycare-devopssalon-service up -d --build
                '''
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
