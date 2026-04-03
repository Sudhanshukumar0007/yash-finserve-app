const clientEmailTemplate = ({ name, email, service }) => {
  return {
    to: email,
    subject: `We received your enquiry — Yash Finserve`,
    html: `
      <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
        <div style="background-color: #3b2f2f; color: #d4af37; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">YASH FINSERVE</h1>
        </div>
        <div style="padding: 20px; background-color: #ffffff;">
          <p style="font-size: 16px;">Dear <strong>${name}</strong>,</p>
          <p style="font-size: 16px; line-height: 1.5;">
            Thank you for reaching out to Yash Finserve. We have successfully received your enquiry ${service ? `regarding our <strong>${service}</strong>` : ''}.
          </p>
          <p style="font-size: 16px; line-height: 1.5;">
            Our team is currently reviewing your message and will get back to you within 24 hours to discuss how we can assist you.
          </p>
          <p style="font-size: 16px; line-height: 1.5;">
            For immediate assistance, please feel free to reach us directly using the contact information below.
          </p>
          <div style="margin-top: 30px; padding: 15px; background-color: #f8f9fa; border-radius: 5px;">
            <p style="margin: 0 0 5px 0; font-size: 14px;"><strong>Direct Contact:</strong></p>
            <p style="margin: 0 0 5px 0; font-size: 14px;">📞 Phone: +91 98765 43210</p>
            <p style="margin: 0 0 5px 0; font-size: 14px;">✉️ Email: info@yashfinserve.com</p>
            <p style="margin: 0; font-size: 14px;">📍 Address: 123 Financial District, Business Hub, Mumbai, Maharashtra 400001</p>
          </div>
        </div>
        <div style="background-color: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #555; border-top: 1px solid #ddd;">
          <p style="margin: 0;">Yash Finserve | Professional Accounting & Bookkeeping</p>
        </div>
      </div>
    `
  };
};

module.exports = clientEmailTemplate;
