import Goal from "../models/Goal.js";

// Create Goal
export const createGoal = async (req, res) => {
  try {
    const goal = await Goal.create({
      title: req.body.title,
      user: req.user._id,
    });

    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get My Goals
export const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(goals);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Toggle Goal
export const toggleGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({
        message: "Goal not found",
      });
    }

    if (goal.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    goal.completed = !goal.completed;

    await goal.save();

    res.status(200).json(goal);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Goal
export const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({
        message: "Goal not found",
      });
    }

    if (goal.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    await Goal.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Goal deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};