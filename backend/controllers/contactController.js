const Enquiry = require('../models/Enquiry');
const asyncHandler = require('../utils/asyncHandler');
const sendEmail = require('../utils/sendEmail');
const ownerEmailTemplate = require('../templates/ownerEmail');
const clientEmailTemplate = require('../templates/clientEmail');

exports.submitEnquiry = asyncHandler(async (req, res, next) => {
  const { name, email, phone, service, message } = req.body;
  const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  const enquiry = await Enquiry.create({
    name,
    email,
    phone,
    service,
    message,
    ipAddress
  });

  const data = { name, email, phone, service, message };

  // Send emails async, fire-and-forget
  sendEmail(ownerEmailTemplate(data)).catch((err) => {
    console.error(`Failed to send owner email for enquiry ${enquiry._id}:`, err);
  });

  sendEmail(clientEmailTemplate(data)).catch((err) => {
    console.error(`Failed to send client email for enquiry ${enquiry._id}:`, err);
  });

  res.status(201).json({
    success: true,
    message: 'Enquiry submitted. We will contact you within 24 hours.'
  });
});
