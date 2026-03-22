const Joi = require('joi');
const emailService = require('../services/email.service');
const logger = require('../utils/logger');

// Validation schema for incoming email request
const emailSchema = Joi.object({
  to: Joi.string().email().required(),
  subject: Joi.string().min(1).required(),
  text: Joi.string().min(1).required(),
  html: Joi.string().optional()
});

class EmailController {
  
  async sendEmail(req, res) {
    try {
      // 1. Validate request body
      const { error, value } = emailSchema.validate(req.body);
      
      if (error) {
        logger.warn('Email validation failed', { details: error.details });
        return res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: error.details.map(err => err.message)
        });
      }

      // 2. Call service layer
      const info = await emailService.sendEmail({
        to: value.to,
        subject: value.subject,
        text: value.text,
        html: value.html
      });

      // 3. Formulate success response
      return res.status(200).json({
        success: true,
        message: 'Email sent successfully',
        messageId: info.messageId
      });

    } catch (error) {
      logger.error('Error processing email request', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error while sending email',
      });
    }
  }
}

module.exports = new EmailController();
