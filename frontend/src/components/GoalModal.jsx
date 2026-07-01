import { useState } from "react";
import { createGoal } from "../services/user";
import toast from "react-hot-toast";

export default function GoalModal({
  isOpen,
  onClose,
  onGoalCreated,
}) {
  const [title, setTitle] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return toast.error("Goal cannot be empty");
    }

    try {
      const goal = await createGoal(title);

      toast.success("Goal added successfully 🎯");

      if (onGoalCreated) {
        onGoalCreated(goal);
      }

      setTitle("");
      onClose();

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to add goal"
      );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="bg-[#0b1220] w-full max-w-md rounded-2xl border border-slate-700 p-6">

        <h2 className="text-2xl font-bold text-white mb-6">
          Add Study Goal
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            placeholder="Enter your goal..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500"
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-slate-700 hover:bg-slate-600"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700"
            >
              Add Goal
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}