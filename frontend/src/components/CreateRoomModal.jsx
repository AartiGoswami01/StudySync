import { useState } from "react";
import toast from "react-hot-toast";
import { createRoom } from "../services/User";

function CreateRoomModal({ isOpen, onClose }) {
  const [roomData, setRoomData] = useState({
    name: "",
    subject: "",
    description: "",
    maxMembers: 10,
  });

  const handleChange = (e) => {
    setRoomData({
      ...roomData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createRoom(roomData);

      toast.success("Room Created Successfully 🎉");

      setRoomData({
        name: "",
        subject: "",
        description: "",
        maxMembers: 10,
      });

      onClose();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to create room"
      );

      console.log(error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-[#0b1220] border border-slate-800 rounded-2xl p-6 w-full max-w-md shadow-2xl shadow-indigo-900/20">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-white">
            Create Room
          </h2>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-red-500 text-3xl transition"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Room Name"
            value={roomData.name}
            onChange={handleChange}
            className="w-full bg-[#111827] border border-slate-700 rounded-lg p-3 text-white"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={roomData.subject}
            onChange={handleChange}
            className="w-full bg-[#111827] border border-slate-700 rounded-lg p-3 text-white"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={roomData.description}
            onChange={handleChange}
            className="w-full bg-[#111827] border border-slate-700 rounded-lg p-3 text-white"
          />

          <label className="text-slate-300 text-sm">
            Max Members
          </label>

          <input
            type="number"
            name="maxMembers"
            value={roomData.maxMembers}
            onChange={handleChange}
            className="w-full bg-[#111827] border border-slate-700 rounded-lg p-3 text-white"
          />

          <div className="flex gap-3">

            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-slate-700 py-3 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg"
            >
              Create
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default CreateRoomModal;