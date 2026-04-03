const transporter = require('../config/mailer');

const sendEmail = async ({ to, subject, html }) => {
  try {
    await transporter.sendMail({
      from: `"Yash Finserve" <${require('../config/env').email.user}>`,
      to,
      subject,
      html
    });
    return { success: true };
  } catch (error) {
    console.error(`Email send failed: ${error.message}`);
    return { success: false, error: error.message };
  }
};

module.exports = sendEmail;
