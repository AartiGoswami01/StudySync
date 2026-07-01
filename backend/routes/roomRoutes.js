import express from "express";

import {
  createRoom,
  getRooms,
  getMyRooms,
  getRoomById,
  deleteRoom,
  joinRoom,
  leaveRoom,
} from "../controllers/roomController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createRoom);

router.get("/", protect, getRooms);

router.get("/my", protect, getMyRooms);

router.get("/:id", protect, getRoomById);

router.put("/:id/join", protect, joinRoom);

router.delete("/:id", protect, deleteRoom);

router.put("/:id/leave", protect, leaveRoom);

export default router;