const mongoose = require('mongoose');

const EnquirySchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true, maxlength: 100 },
  email:     { type: String, required: true, trim: true, lowercase: true },
  phone:     { type: String, trim: true, maxlength: 15 },
  service:   {
    type: String,
    enum: [
      'Financial Record-Keeping',
      'Taxation Services',
      'Payroll Management',
      'Financial Reporting',
      'Financial Advisory',
      'Company Incorporation & LLP',
      'Other'
    ]
  },
  message:   { type: String, required: true, trim: true, maxlength: 2000 },
  status:    { type: String, enum: ['new', 'read', 'resolved'], default: 'new' },
  ipAddress: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

EnquirySchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

EnquirySchema.index({ status: 1 });
EnquirySchema.index({ createdAt: -1 });

EnquirySchema.virtual('formattedDate').get(function () {
  const date = this.createdAt;
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
});

EnquirySchema.set('toJSON', { virtuals: true });
EnquirySchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Enquiry', EnquirySchema);
