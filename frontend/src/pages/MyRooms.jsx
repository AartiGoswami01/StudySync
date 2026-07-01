import { useEffect, useState } from "react";
import { getRooms, getMyRooms } from "../services/user";
import { useNavigate } from "react-router-dom";
import { FiUsers, FiArrowLeft } from "react-icons/fi";

export default function MyRooms() {
  const [rooms, setRooms] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRooms = async () => {
      const data = await getMyRooms();
      setRooms(data);
    };

    fetchRooms();
  }, []);

  return (
    <div className="min-h-screen bg-[#050816] text-white px-8 py-8">

      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate("/dashboard")}
          className="p-2 rounded-lg bg-[#0b1220] hover:bg-indigo-600 transition"
        >
          <FiArrowLeft size={20} />
        </button>

        <h1 className="text-4xl font-bold">My Joined Rooms</h1>
      </div>

      {rooms.length === 0 ? (
        <div className="bg-[#0b1220] border border-slate-800 rounded-2xl h-72 flex flex-col justify-center items-center">
          <FiUsers size={55} className="text-indigo-500 mb-4" />
          <h2 className="text-2xl font-semibold">No Rooms Joined</h2>
          <p className="text-slate-400 mt-2">
            Join a study room to start collaborating.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <div
              key={room._id}
              onClick={() => navigate(`/room/${room._id}`)}
              className="bg-[#0b1220] border border-slate-800 rounded-2xl p-6 cursor-pointer hover:border-indigo-500 hover:-translate-y-1 transition"
            >
              <h2 className="text-2xl font-bold mb-2">{room.name}</h2>

              <p className="text-indigo-400 mb-2">{room.subject}</p>

              <p className="text-slate-400 text-sm mb-5">
                {room.description}
              </p>

              <div className="flex items-center gap-2 text-slate-300">
                <FiUsers />
                <span>{room.members.length} Members</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}