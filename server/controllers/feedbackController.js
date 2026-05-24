const Feedback = require("../models/Feedback");
const Settings = require("../models/Settings");
const Teacher = require("../models/Teacher");

const submitFeedback = async (req, res) => {
  try {
    const { teacherId, rating, comment, isAnonymous } = req.body;
    if (!teacherId || !rating || !comment) {
      return res.status(400).json({ message: "Teacher, rating and comment are required." });
    }
    if (Number(rating) < 1 || Number(rating) > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5." });
    }

    const settings = await Settings.findOne();
    if (!settings?.feedbackOpen) {
      return res.status(403).json({ message: "Feedback submissions are currently closed." });
    }

    const teacher = await Teacher.findById(teacherId);
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found." });
    }

    const existingFeedback = await Feedback.findOne({
      submittedBy: req.user._id,
      teacherId,
    });
    if (existingFeedback) {
      return res.status(400).json({ message: "You have already submitted feedback for this teacher." });
    }

    const feedback = await Feedback.create({
      studentId: isAnonymous ? null : req.user._id,
      submittedBy: req.user._id,
      teacherId,
      rating,
      comment: comment.trim(),
      isAnonymous: Boolean(isAnonymous),
    });

    return res.status(201).json({ message: "Feedback submitted.", feedback });
  } catch (error) {
    return res.status(500).json({ message: "Failed to submit feedback." });
  }
};

const getMyFeedback = async (req, res) => {
  try {
    const feedbackList = await Feedback.find({ studentId: req.user._id })
      .populate("teacherId", "name subject department")
      .sort({ createdAt: -1 });
    return res.status(200).json({ feedback: feedbackList });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch your feedback." });
  }
};

const getAllFeedback = async (req, res) => {
  try {
    const { teacher, rating } = req.query;
    const filter = {};
    if (teacher) {
      filter.teacherId = teacher;
    }
    if (rating) {
      filter.rating = Number(rating);
    }

    const feedbackList = await Feedback.find(filter)
      .populate("teacherId", "name subject department")
      .populate("studentId", "name email department")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      feedback: feedbackList.map((item) => ({
        ...item.toObject(),
        studentId: item.isAnonymous ? null : item.studentId,
      })),
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch feedback." });
  }
};

const getTeacherFeedback = async (req, res) => {
  try {
    const feedbackList = await Feedback.find({ teacherId: req.params.id })
      .populate("teacherId", "name subject department")
      .sort({ createdAt: -1 });

    return res.status(200).json({ feedback: feedbackList });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch teacher feedback." });
  }
};

module.exports = {
  submitFeedback,
  getMyFeedback,
  getAllFeedback,
  getTeacherFeedback,
};
