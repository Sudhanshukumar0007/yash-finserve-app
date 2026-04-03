const jwt = require('jsonwebtoken');
const config = require('../config/env');

module.exports = (adminId) =>
  jwt.sign({ id: adminId }, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
