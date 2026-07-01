import Room from "../models/Room.js";

// Create Room
export const createRoom = async (req, res) => {
  try {
    const { name, description, subject, isPrivate, roomCode } = req.body;

    const room = await Room.create({
      name,
      description,
      subject,
      createdBy: req.user._id,
      members: [req.user._id],
      isPrivate,
      roomCode,
    });

    res.status(201).json(room);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Get All Rooms
export const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find()
      .populate("createdBy", "name email")
      .populate("members", "name email");

    res.status(200).json(rooms);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//Get My Room
export const getMyRooms = async (req, res) => {
  try {
    const rooms = await Room.find({
      members: req.user._id,
    })
      .populate("createdBy", "name email")
      .populate("members", "name email");

    res.status(200).json(rooms);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Get Single Room
export const getRoomById = async (req, res) => {

  try {

    const room = await Room.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("members", "name email");

    if (!room) {
      return res.status(404).json({
        message: "Room not found"
      });
    }

    res.status(200).json(room);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};


// Delete Room
export const deleteRoom = async (req, res) => {

  try {

    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        message: "Room not found"
      });
    }

    await room.deleteOne();

    res.status(200).json({
      message: "Room deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

export const joinRoom = async (req, res) => {
  try {

    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    // Already joined?
    if (room.members.includes(req.user._id)) {
      return res.status(400).json({
        message: "Already joined this room",
      });
    }

    room.members.push(req.user._id);

    await room.save();

    const updatedRoom = await Room.findById(room._id)
      .populate("createdBy", "name email")
      .populate("members", "name email");

    res.status(200).json(updatedRoom);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

export const leaveRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    // Check if user is a member
    if (!room.members.includes(req.user._id)) {
      return res.status(400).json({
        message: "You are not a member of this room",
      });
    }

    // Remove user from members
    room.members = room.members.filter(
      (member) => member.toString() !== req.user._id.toString()
    );

    await room.save();

    const updatedRoom = await Room.findById(room._id)
      .populate("createdBy", "name email")
      .populate("members", "name email");

    res.status(200).json(updatedRoom);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};