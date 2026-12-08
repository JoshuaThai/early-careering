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
        DB_HOST = "${process.env.DB_HOST}"
        DB_PORT = "${process.env.DB_PORT}"
        DB_NAME = "${process.env.DB_NAME}"
        DB_USER = "${process.env.DB_USER}"
        DB_PASSWORD = "${process.env.DB_PASSWORD}"
        BETTER_AUTH_URL = 'http://localhost:3000'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
                sh 'npx playwright install chromium'
            }
        }

        stage('Run Database Migrations') {
            steps {
                sh 'npx drizzle-kit migrate'
            }
        }

        stage('Build Next.js') {
            steps {
                sh 'make build'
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