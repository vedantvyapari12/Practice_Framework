pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        timeout(time: 60, unit: 'MINUTES')
        skipStagesAfterUnstable()
    }

    triggers {
        cron('0 22 * * *')
    }

    environment {
        CI = 'true'
        NOTIFICATION_EMAIL = 'vedantvyapari12@gmail.com'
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

            script {
                def buildStatus = currentBuild.currentResult ?: 'UNKNOWN'

                try {
                    emailext(
                        subject: "${buildStatus}: ${env.JOB_NAME} - Build #${env.BUILD_NUMBER}",
                        to: env.NOTIFICATION_EMAIL,
                        mimeType: 'text/html',
                        attachLog: true,
                        compressLog: true,
                        body: """
<p>Hello Team,</p>
<p>Playwright Automation Execution finished.</p>
<ul>
  <li><b>Job:</b> ${env.JOB_NAME}</li>
  <li><b>Build:</b> #${env.BUILD_NUMBER}</li>
  <li><b>Status:</b> ${buildStatus}</li>
  <li><b>Jenkins Build:</b> <a href="${env.BUILD_URL}">${env.BUILD_URL}</a></li>
  <li><b>Allure Report:</b> <a href="${env.BUILD_URL}allure/">${env.BUILD_URL}allure/</a></li>
</ul>
<p>Please review the Jenkins log, Playwright report, and Allure report.</p>
<p>Regards,<br/>QA Automation Team</p>
"""
                    )
                    echo "Email notification sent to ${env.NOTIFICATION_EMAIL}"
                } catch (Exception emailError) {
                    echo "Email notification could not be sent: ${emailError.message}"
                }
            }
        }
    }
}
