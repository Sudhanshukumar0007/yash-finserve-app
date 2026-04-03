const mongoose = require('mongoose');
const config = require('../config/env');
const Admin = require('../models/Admin');

const seedAdmin = async () => {
  try {
    await mongoose.connect(config.mongoUri);

    const { email, password, name } = config.seed;

    if (!email || !password || !name) {
      console.error('Seed credentials missing in environment variables');
      process.exit(1);
    }

    const adminExists = await Admin.findOne({ email });

    if (adminExists) {
      console.log(`Admin already exists: ${email}`);
      process.exit(0);
    }

    await Admin.create({
      name,
      email,
      password
    });

    console.log(`Admin created successfully: ${email}`);
    process.exit(0);
  } catch (error) {
    console.error(`Error during admin seeding: ${error.message}`);
    process.exit(1);
  }
};

seedAdmin();
