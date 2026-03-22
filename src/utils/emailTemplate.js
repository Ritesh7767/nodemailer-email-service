/**
 * Generates a basic HTML email template.
 * @param {string} content - The main body text/content of the email
 * @returns {string} - The full HTML string
 */
const generateBasicTemplate = (content) => {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 600px;
        margin: 20px auto;
        background-color: #ffffff;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .header {
        background-color: #007bff;
        color: #ffffff;
        padding: 10px 20px;
        border-radius: 8px 8px 0 0;
        text-align: center;
      }
      .content {
        padding: 20px;
        color: #333333;
        line-height: 1.6;
      }
      .footer {
        text-align: center;
        padding: 10px;
        font-size: 12px;
        color: #777777;
        border-top: 1px solid #dddddd;
        margin-top: 20px;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h2>Notification</h2>
      </div>
      <div class="content">
        <p>${content.replace(/\n/g, '<br>')}</p>
      </div>
      <div class="footer">
        <p>This is an automated message, please do not reply.</p>
      </div>
    </div>
  </body>
  </html>
  `;
};

module.exports = {
  generateBasicTemplate
};
