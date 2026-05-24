const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Settings = require("../models/Settings");
const Teacher = require("../models/Teacher");

const seedInitialData = async () => {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@college.edu";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123";

  const adminExists = await User.findOne({ email: adminEmail.toLowerCase() });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    await User.create({
      name: "System Admin",
      email: adminEmail.toLowerCase(),
      password: hashedPassword,
      role: "admin",
      department: "Administration",
    });
  }

  const settingsExists = await Settings.findOne();
  if (!settingsExists) {
    await Settings.create({ feedbackOpen: true });
  }

  const teacherCount = await Teacher.countDocuments();
  if (teacherCount === 0) {
    await Teacher.insertMany([
      { name: "Dr. Priya Singh", subject: "Database Systems", department: "CSE" },
      { name: "Prof. Rahul Mehta", subject: "Operating Systems", department: "CSE" },
      { name: "Dr. Neha Verma", subject: "Digital Electronics", department: "ECE" },
    ]);
  }
};

module.exports = seedInitialData;
