import Note from "../models/Note.js";
import fs from "fs";
import path from "path";
import cloudinary from "../config/cloudinary.js";

// Upload PDF
export const createNote = async (req, res) => {
  try {
    const { title, room } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF",
      });
    }

    console.log(req.file);

    const note = await Note.create({
      title,
      room,
      uploadedBy: req.user._id,
      fileName: req.file.originalname,
      fileUrl: req.file.path,
    });

    const populatedNote = await Note.findById(note._id)
      .populate("uploadedBy", "name email");

    res.status(201).json(populatedNote);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};


// Get Notes of a Room
export const getNotes = async (req, res) => {
  try {

    const notes = await Note.find({
      room: req.params.roomId,
    })
      .populate("uploadedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(notes);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Update Note
export const updateNote = async (req, res) => {
  try {

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    note.title = req.body.title || note.title;
    note.content = req.body.content || note.content;

    await note.save();

    const updatedNote = await Note.findById(note._id)
      .populate("uploadedBy", "name email");

    res.json(updatedNote);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Delete Note
export const deleteNote = async (req, res) => {
  try {

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    const filePath = path.join("uploads", note.fileName);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await note.deleteOne();

    res.json({
      message: "Note deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};