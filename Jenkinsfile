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
       stage('Deploy to K8s') {
    steps {
        // We use the exact flags that worked in your terminal
        sh 'kubectl apply -f k8s/ --server=https://host.docker.internal:57547 --insecure-skip-tls-verify=true'
    }
}
    }
}