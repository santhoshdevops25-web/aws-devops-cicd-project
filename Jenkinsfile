pipeline {
    agent any

    environment {
        AWS_REGION = "ap-south-1"
        AWS_ACCOUNT_ID = "922364433109"
        ECR_REPOSITORY = "aws-devops-cicd-repo"
        IMAGE_TAG = "latest"

        APP_SERVER = "3.110.86.127"
        APP_USER = "ubuntu"

        IMAGE_URI = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/${ECR_REPOSITORY}:${IMAGE_TAG}"
    }

    stages {

        stage('Checkout Source') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                docker build -t ${ECR_REPOSITORY}:${IMAGE_TAG} ./app
                '''
            }
        }

        stage('Login to Amazon ECR') {
            steps {
                sh '''
                aws ecr get-login-password --region ${AWS_REGION} \
                | docker login --username AWS --password-stdin \
                ${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com
                '''
            }
        }

        stage('Tag Docker Image') {
            steps {
                sh '''
                docker tag ${ECR_REPOSITORY}:${IMAGE_TAG} ${IMAGE_URI}
                '''
            }
        }

        stage('Push Image to ECR') {
            steps {
                sh '''
                docker push ${IMAGE_URI}
                '''
            }
        }

        stage('Deploy to Application Server') {
            steps {
                sh '''
                ssh -o StrictHostKeyChecking=no ${APP_USER}@${APP_SERVER} "

                aws ecr get-login-password --region ${AWS_REGION} \
                | docker login --username AWS --password-stdin \
                ${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com

                docker pull ${IMAGE_URI}

                docker stop app || true
                docker rm app || true

                docker run -d \
                  --name app \
                  -p 80:80 \
                  --restart always \
                  ${IMAGE_URI}
                "
                '''
            }
        }
    }

    post {
        success {
            echo "======================================="
            echo "Application deployed successfully!"
            echo "======================================="
        }

        failure {
            echo "======================================="
            echo "Pipeline failed!"
            echo "======================================="
        }
    }
}
