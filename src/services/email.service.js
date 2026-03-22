const nodemailer = require("nodemailer");
const config = require("../config/env");
const logger = require("../utils/logger");
const { generateBasicTemplate } = require("../utils/emailTemplate");

class EmailService {
  constructor() {
    // this.transporter = nodemailer.createTransport({
    //   host: config.email.host,
    //   port: config.email.port,
    //   secure: config.email.secure,
    //   ignoreTLS: true, // For MailHog specifically to prevent TLS issues
    // });
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // this.transporter = nodemailer.createTransport({
    //   host: "smtp.gmail.com",
    //   port: 587,
    //   secure: false,
    //   auth: {
    //     user: process.env.EMAIL_USER,
    //     pass: process.env.EMAIL_PASS,
    //   },
    // });
  }
  /**
   * Internal method to send an email with retry logic
   */
  async _sendWithRetry(mailOptions, retries = 2) {
    let attempt = 0;
    while (attempt <= retries) {
      try {
        const info = await this.transporter.sendMail(mailOptions);
        logger.info(`Email sent successfully to ${mailOptions.to}`, {
          messageId: info.messageId,
        });
        return info;
      } catch (error) {
        attempt++;
        logger.warn(
          `Failed to send email to ${mailOptions.to}. Attempt ${attempt} of ${retries + 1}`,
          { error: error.message },
        );
        if (attempt > retries) {
          logger.error(
            `Max retries reached. Could not send email to ${mailOptions.to}.`,
            error,
          );
          throw new Error("Failed to send email after multiple attempts");
        }
        // Basic exponential backoff: wait 1s, then 2s
        const delay = attempt * 1000;
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  /**
   * Sends an email immediately.
   */
  async sendEmail({ to, subject, text, html }) {
    try {
      // Use the provided HTML or generate it from text if not provided
      const htmlContent = html || generateBasicTemplate(text);

      const mailOptions = {
        from: '"Express Email Service" <noreply@example.com>',
        to,
        subject,
        text,
        html: htmlContent,
      };

      const result = await this._sendWithRetry(mailOptions);
      return result;
    } catch (error) {
      logger.error("Error in sendEmail method", error);
      throw error;
    }
  }
}

module.exports = new EmailService();
