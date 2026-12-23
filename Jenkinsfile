pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        timeout(time: 60, unit: 'MINUTES')
        skipStagesAfterUnstable()
    }

    triggers {
        cron('0 22 * * *')
    }

    parameters {
        string(
            name: 'NOTIFICATION_EMAIL',
            defaultValue: 'vedantvyapari12@gmail.com',
            description: 'Email address for test execution notifications'
        )
    }

    environment {
        CI = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
                bat 'npx playwright install'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'npm test'
            }
        }
    }

    post {
        always {
            allure([
                results: [[path: 'allure-results']]
            ])

            archiveArtifacts(
                artifacts: 'playwright-report/**,allure-results/**,test-results/**',
                allowEmptyArchive: true,
                fingerprint: true
            )
        }

        success {
            emailext(
                subject: "SUCCESS: ${env.JOB_NAME} - Build #${env.BUILD_NUMBER}",
                to: "${params.NOTIFICATION_EMAIL}",
                body: """
Hello Team,

Playwright Automation Execution PASSED.

Job: ${env.JOB_NAME}
Build: #${env.BUILD_NUMBER}
Status: SUCCESS

Jenkins Build: ${env.BUILD_URL}
Allure Report: ${env.BUILD_URL}allure/

Regards,
QA Automation Team
"""
            )
        }

        failure {
            emailext(
                subject: "FAILURE: ${env.JOB_NAME} - Build #${env.BUILD_NUMBER}",
                to: "${params.NOTIFICATION_EMAIL}",
                body: """
Hello Team,

Playwright Automation Execution FAILED.

Job: ${env.JOB_NAME}
Build: #${env.BUILD_NUMBER}
Status: FAILURE

Jenkins Build: ${env.BUILD_URL}

Please check the Playwright and Allure reports.

Regards,
QA Automation Team
"""
            )
        }
    }
}
