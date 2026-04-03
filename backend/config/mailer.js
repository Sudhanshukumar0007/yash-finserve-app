const nodemailer = require('nodemailer');
const config = require('./env');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: config.email.user,
    pass: config.email.pass
  }
});

transporter.verify((error, success) => {
  if (error) {
    console.warn(`Nodemailer verification warning/error: ${error.message}`);
  } else {
    console.log('Nodemailer is ready to send emails');
  }
});

module.exports = transporter;
