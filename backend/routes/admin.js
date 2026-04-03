const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/enquiries', adminController.getEnquiries);
router.get('/enquiries/:id', adminController.getEnquiryById);
router.patch('/enquiries/:id', adminController.updateEnquiryStatus);
router.delete('/enquiries/:id', adminController.deleteEnquiry);
router.get('/stats', adminController.getStats);

module.exports = router;
