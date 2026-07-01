import Session from "../models/Session.js";

// Create Session
export const createSession = async (req, res) => {
  try {
    const session = await Session.create({
      duration: req.body.duration,
      user: req.user._id,
    });

    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get My Sessions
export const getSessions = async (req, res) => {
  try {
    const sessions = await Session.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(sessions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Session
export const deleteSession = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({
        message: "Session not found",
      });
    }

    if (session.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    await Session.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Session deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};