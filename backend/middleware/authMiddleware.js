const jwt = require('jsonwebtoken');
const config = require('../config/env');
const Admin = require('../models/Admin');

const authMiddleware = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, error: 'No token. Access denied.' });
  }

  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    req.admin = await Admin.findById(decoded.id);

    if (!req.admin) {
      return res.status(401).json({ success: false, error: 'Admin account not found' });
    }

    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, error: 'Token expired. Please log in again.' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({ success: false, error: 'Invalid token.' });
    }
    return res.status(401).json({ success: false, error: 'Not authorized' });
  }
};

module.exports = authMiddleware;
