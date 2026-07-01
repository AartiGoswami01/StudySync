import Chat from "../models/Chat.js";

// Save Message
export const saveMessage = async (req, res) => {
  try {
    const chat = await Chat.create({
      room: req.body.room,
      sender: req.body.sender,
      message: req.body.message,
    });

    res.status(201).json(chat);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Messages
export const getMessages = async (req, res) => {
  try {
    const messages = await Chat.find({
      room: req.params.roomId,
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};