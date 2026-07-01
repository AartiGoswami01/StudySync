import { useState } from "react";

function AddNoteModal({ isOpen, onClose, onSave, roomId }) {
  const [note, setNote] = useState({
    title: "",
  });
  const [pdf, setPdf] = useState(null);

  const handleChange = (e) => {
    setNote({
      ...note,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", note.title);
    formData.append("pdf", pdf);

    await onSave(formData);

    setNote({
      title: "",
    });

    setPdf(null);

    onClose();
  };
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-[#0b1220] rounded-2xl p-6 w-full max-w-lg border border-slate-700">

        <h2 className="text-2xl font-bold text-white mb-5">
          Add Note
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="title"
            placeholder="Title"
            value={note.title}
            onChange={handleChange}
            className="w-full bg-[#111827] border border-slate-700 rounded-lg p-3 text-white"
          />

          <div className="space-y-2">
            <label className="block text-slate-300 text-sm">
              Upload PDF
            </label>

            <label className="cursor-pointer flex items-center justify-between bg-[#111827] border border-slate-700 rounded-lg px-4 py-3 hover:border-indigo-500 transition">

              <span className="text-slate-400 truncate">
                {pdf ? pdf.name : "No PDF selected"}
              </span>

              <span className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg text-white text-sm">
                Browse
              </span>

              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => setPdf(e.target.files[0])}
              />

            </label>
          </div>

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg border border-slate-700"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700"
            >
              Save
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddNoteModal;