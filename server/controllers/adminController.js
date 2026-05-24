const Feedback = require("../models/Feedback");
const Settings = require("../models/Settings");
const Teacher = require("../models/Teacher");

const getDashboard = async (_req, res) => {
  try {
    const [totalFeedback, totalTeachers, avgRatingData, settings] = await Promise.all([
      Feedback.countDocuments(),
      Teacher.countDocuments(),
      Feedback.aggregate([{ $group: { _id: null, avgRating: { $avg: "$rating" } } }]),
      Settings.findOne(),
    ]);

    return res.status(200).json({
      stats: {
        totalFeedback,
        totalTeachers,
        averageRating: avgRatingData[0]?.avgRating?.toFixed(1) || "0.0",
      },
      settings,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load dashboard." });
  }
};

const updateSettings = async (req, res) => {
  try {
    const { feedbackOpen } = req.body;
    if (typeof feedbackOpen !== "boolean") {
      return res.status(400).json({ message: "feedbackOpen must be true or false." });
    }

    const settings = await Settings.findOneAndUpdate(
      {},
      { feedbackOpen },
      { new: true, upsert: true }
    );

    return res.status(200).json({ message: "Settings updated.", settings });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update settings." });
  }
};

module.exports = { getDashboard, updateSettings };
