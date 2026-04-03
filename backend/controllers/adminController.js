const Enquiry = require('../models/Enquiry');
const asyncHandler = require('../utils/asyncHandler');

exports.getEnquiries = asyncHandler(async (req, res, next) => {
  const { status, page = 1, limit = 10, sort = '-createdAt' } = req.query;

  const filter = {};
  if (status && ['new', 'read', 'resolved'].includes(status)) {
    filter.status = status;
  }

  const limitNumber = parseInt(limit, 10);
  const pageNumber = parseInt(page, 10);
  const skip = (pageNumber - 1) * limitNumber;

  const enquiries = await Enquiry.find(filter)
    .sort(sort)
    .skip(skip)
    .limit(limitNumber);

  const total = await Enquiry.countDocuments(filter);

  res.status(200).json({
    success: true,
    data: {
      enquiries,
      total,
      page: pageNumber,
      totalPages: Math.ceil(total / limitNumber)
    }
  });
});

exports.getEnquiryById = asyncHandler(async (req, res, next) => {
  const enquiry = await Enquiry.findById(req.params.id);

  if (!enquiry) {
    return res.status(404).json({ success: false, error: 'Enquiry not found' });
  }

  if (enquiry.status === 'new') {
    enquiry.status = 'read';
    enquiry.updatedAt = Date.now();
    await enquiry.save();
  }

  res.status(200).json({
    success: true,
    data: enquiry
  });
});

exports.updateEnquiryStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;

  if (!['new', 'read', 'resolved'].includes(status)) {
    return res.status(400).json({ success: false, error: 'Invalid status' });
  }

  const enquiry = await Enquiry.findByIdAndUpdate(
    req.params.id,
    { status, updatedAt: Date.now() },
    { new: true, runValidators: true }
  );

  if (!enquiry) {
    return res.status(404).json({ success: false, error: 'Enquiry not found' });
  }

  res.status(200).json({
    success: true,
    data: enquiry
  });
});

exports.deleteEnquiry = asyncHandler(async (req, res, next) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

  if (!enquiry) {
    return res.status(404).json({ success: false, error: 'Enquiry not found' });
  }

  res.status(200).json({
    success: true,
    message: 'Enquiry deleted'
  });
});

exports.getStats = asyncHandler(async (req, res, next) => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [total, newCount, resolved, thisMonth] = await Promise.all([
    Enquiry.countDocuments(),
    Enquiry.countDocuments({ status: 'new' }),
    Enquiry.countDocuments({ status: 'resolved' }),
    Enquiry.countDocuments({ createdAt: { $gte: startOfMonth } })
  ]);

  res.status(200).json({
    success: true,
    data: {
      total,
      new: newCount,
      resolved,
      thisMonth
    }
  });
});
