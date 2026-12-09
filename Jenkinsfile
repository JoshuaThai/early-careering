pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        timeout(time: 20, unit: 'MINUTES')
    }

    tools {
        nodejs 'node-24'
    }

    environment {
        CI = 'true'
        BETTER_AUTH_URL = 'http://localhost:3000'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
                dir('early-careering') {
                    sh 'npm ci'
                }
                sh 'npx playwright install --with-deps'
            }
        }

        stage('Build Next.js') {
            steps {
                dir('early-careering') {
                    sh 'npm run build'
                }
            }
        }

        stage('Run End-to-End Tests') {
            steps {
                sh '''
                npx playwright test
                '''
            }

            post {
                always {
                    archiveArtifacts(
                        artifacts: 'next-start.log, screenshots/**, test-results/**',
                        allowEmptyArchive: true
                    )
                }
            }
        }
    }
}