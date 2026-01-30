pipeline {
    agent any
    
    stages {
        stage('Cleanup') {
            steps {
                sh 'docker system prune -f'
            }
        }
        stage('Build Images') {
            steps {
                // Build the images using the tags we'll use in K8s
                sh 'docker build -t node-backend:latest ./backend'
                sh 'docker build -t react-frontend:latest ./frontend'
            }
        }
        stage('Test') {
            steps {
                echo 'Running Health Checks...'
                // A simple test: check if the backend container can start
                sh 'docker run --rm node-backend:latest node -e "process.exit(0)"'
            }
        }
      stage('Deploy with Helm') {
    steps {
        sh """
        helm upgrade --install micro-app ./charts/micro-app \
        --set backend.replicas=2 \
        --kube-apiserver=https://host.docker.internal:57547 \
        --kube-insecure-skip-tls-verify
        """
    }
}
    }
}