import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true,
  },

  subject: {
    type: String,
    required: true,
  },

  description: {
    type: String,
  },

  maxMembers: {
    type: Number,
    default: 10,
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  members: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
},
{
  timestamps: true,
}
);

export default mongoose.model("Room", roomSchema);