const express = require('express');
const emailController = require('../controllers/email.controller');

const router = express.Router();

// Synchronous email sending (blocks until sent)
router.post('/send', emailController.sendEmail.bind(emailController));

module.exports = router;
