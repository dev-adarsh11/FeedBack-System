const Teacher = require("../models/Teacher");

const getTeachers = async (_req, res) => {
  try {
    const teachers = await Teacher.find().sort({ name: 1 });
    return res.status(200).json({ teachers });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch teachers." });
  }
};

module.exports = { getTeachers };
