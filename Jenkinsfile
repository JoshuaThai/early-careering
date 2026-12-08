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
        DB_HOST = 'mysql'
        DB_PORT = '3306'
        DB_NAME = 'earlycareering_test'
        DB_USER = 'earlycareering_test'
        DB_PASSWORD = credentials('earlycareering-test-db-password')
        BETTER_AUTH_SECRET = credentials('earlycareering-test-auth-secret')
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