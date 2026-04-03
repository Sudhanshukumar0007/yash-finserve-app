const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { validateContactRules, validateContactMiddleware } = require('../middleware/validateContact');
const rateLimiter = require('../middleware/rateLimiter');

router.post(
  '/',
  rateLimiter,
  validateContactRules,
  validateContactMiddleware,
  contactController.submitEnquiry
);

module.exports = router;
