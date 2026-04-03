const config = require('../config/env');

const ownerEmailTemplate = ({ name, email, phone, service, message }) => {
  return {
    to: config.email.owner,
    subject: `New Enquiry from ${name} — Yash Finserve`,
    html: `
      <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
        <div style="background-color: #3b2f2f; color: #d4af37; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">YASH FINSERVE</h1>
          <p style="margin: 5px 0 0 0; font-size: 16px; color: #fff;">New Client Enquiry</p>
        </div>
        <div style="padding: 20px; background-color: #ffffff;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold; width: 30%;">Name</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">
                <a href="mailto:${email}" style="color: #0056b3;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Phone</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${phone || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Service</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${service || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; vertical-align: top;">Message</td>
              <td style="padding: 10px; white-space: pre-wrap;">${message}</td>
            </tr>
          </table>
          <p style="font-size: 12px; color: #777; margin-top: 20px; text-align: right;">
            Received on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
          </p>
        </div>
        <div style="background-color: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #555; border-top: 1px solid #ddd;">
          <p style="margin: 0;">Yash Finserve | Professional Accounting & Bookkeeping</p>
          <p style="margin: 5px 0 0 0;">This is an automated notification from your website.</p>
        </div>
      </div>
    `
  };
};

module.exports = ownerEmailTemplate;
