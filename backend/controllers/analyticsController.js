import Room from "../models/Room.js";
import Note from "../models/Note.js";
import Session from "../models/Session.js";

export const getAnalytics = async (req, res) => {
  try {
    const totalRooms = await Room.countDocuments({
      members: req.user._id,
    });

    const totalNotes = await Note.countDocuments({
      createdBy: req.user._id,
    });

    const sessions = await Session.find({
      user: req.user._id,
    });

    const totalStudyHours =
      sessions.reduce(
        (sum, session) => sum + session.duration,
        0
      ) / 60;

    res.status(200).json({
      totalRooms,
      totalNotes,
      totalStudyHours,
      currentStreak: req.user.streak,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};