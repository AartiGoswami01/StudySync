import { getRooms, getSessions, getMyRooms, getNotes, getGoals, toggleGoal, deleteGoal } from "../services/user";
import { FiBookOpen, FiTarget, FiCalendar, FiUser, FiTrash2 } from "react-icons/fi";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GoalModal from "../components/GoalModal";
import CreateRoomModal from "../components/CreateRoomModal";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

function Dashboard() {
  const [rooms, setRooms] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [studyHours, setStudyHours] = useState(0);
  const [myRooms, setMyRooms] = useState([]);
  const [notes, setNotes] = useState([]);
  const [streak, setStreak] = useState(0);
  const [goals, setGoals] = useState([]);
  const [greeting, setGreeting] = useState("");
  const [emoji, setEmoji] = useState("👋");
  const [showGoalModal, setShowGoalModal] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const data = await getRooms();
        setRooms(data);
      } catch (error) {
        console.log(error);
        toast.error("Failed to load rooms");
      }
    };

    fetchRooms();
  }, []);

  useEffect(() => {
    const fetchMyRooms = async () => {
      try {
        const data = await getMyRooms();
        setMyRooms(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchMyRooms();
  }, []);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const sessions = await getSessions();
        console.log(sessions);

        // Study Hours
        const totalMinutes = sessions.reduce(
          (sum, session) => sum + Number(session.duration),
          0
        );

        setStudyHours((totalMinutes / 60).toFixed(1));

        // Streak
        const uniqueDays = [
          ...new Set(
            sessions.map((session) => {
              const d = new Date(session.date);
              d.setHours(0, 0, 0, 0);
              return d.getTime();
            })
          ),
        ].sort((a, b) => b - a);

        let currentStreak = 0;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (const day of uniqueDays) {
          const diffDays = Math.floor(
            (today.getTime() - day) / (1000 * 60 * 60 * 24)
          );

          if (diffDays === currentStreak) {
            currentStreak++;
          } else {
            break;
          }
        }

        setStreak(currentStreak);

      } catch (error) {
        console.log(error);
      }
    };

    fetchSessions();
  }, []);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const totalNotes = [];

        for (const room of myRooms) {
          const roomNotes = await getNotes(room._id);
          totalNotes.push(...roomNotes);
        }

        setNotes(totalNotes);

      } catch (error) {
        console.log(error);
      }
    };

    if (myRooms.length > 0) {
      fetchNotes();
    }
  }, [myRooms]);

  useEffect(() => {
    const hour = new Date().getHours();

    if (hour < 12) {
      setGreeting("Good Morning");
      setEmoji("🌞");
    } else if (hour < 17) {
      setGreeting("Good Afternoon");
      setEmoji("☀️");
    } else if (hour < 21) {
      setGreeting("Good Evening");
      setEmoji("🌇");
    } else {
      setGreeting("Good Night");
      setEmoji("🌙");
    }
  }, []);

  const fetchGoals = async () => {
    try {
      const data = await getGoals();
      setGoals(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#ef4444",
      background: "#0b1220",
      color: "#fff",
    });

    if (result.isConfirmed) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      toast.success("Logged out successfully 👋");
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/20 blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 blur-[140px]" />

      {/* Navbar */}
      <div className="relative z-10 flex justify-between items-center px-10 py-6 border-b border-slate-800">

        <h1 className="text-3xl font-bold">
          Study<span className="text-indigo-500">Sync</span>
        </h1>

        <div className="flex items-center gap-4">

          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center">
            <FiUser />
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg transition"
          >
            Logout
          </button>

        </div>

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-8">

        {/* Welcome */}
        <div className="flex justify-between items-center mb-10">

          <div>
            <h2 className="text-4xl font-bold">
              {greeting}, {user?.name || "User"} {emoji}
            </h2>

            <p className="text-slate-400 mt-2">
              Ready to crush your study goals today?
            </p>
          </div>

          <div className="hidden md:block text-7xl">
            📚
          </div>

        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">

          {[
            ["Rooms Joined", myRooms.length],
            ["Notes Created", notes.length],
            [
              "Study Time",
              Number(studyHours) < 1
                ? `${Math.round(Number(studyHours) * 60)} min`
                : `${studyHours} hrs`,
            ],
            ["Current Streak", `${streak} 🔥`],
          ].map(([title, value]) => (
            <div
              key={title}
              onClick={() => {
                if (title === "Rooms Joined") {
                  navigate("/my-rooms");
                }
              }}
              className="bg-[#0b1220] border border-slate-800 rounded-2xl p-6 cursor-pointer hover:border-indigo-500 transition"
            >
              <h3 className="text-slate-400">{title}</h3>

              <p className="text-4xl font-bold mt-3">
                {value}
              </p>
            </div>
          ))}

        </div>

        {/* Rooms + Goals */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">

          {/* Rooms */}
          <div className="bg-[#0b1220] border border-slate-800 rounded-2xl p-6">

            <div className="flex justify-between items-center mb-5">
              <h3 className="text-2xl font-semibold">
                Your Rooms
              </h3>

              <button
                onClick={() => setShowModal(true)}
                className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg"
              >
                Create Room
              </button>
            </div>

            {rooms.length === 0 ? (
              <div className="text-center py-12">

                <FiBookOpen
                  size={40}
                  className="mx-auto text-indigo-400 mb-4"
                />

                <p className="text-slate-300">
                  No rooms joined yet
                </p>

                <p className="text-slate-500 text-sm mt-2">
                  Create or join your first study room
                </p>

              </div>
            ) : (
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room._id}
                    onClick={() => navigate(`/room/${room._id}`)}
                    className="bg-[#111827] border border-slate-700 rounded-xl p-4 cursor-pointer hover:border-indigo-500 hover:scale-[1.02] transition-all duration-200"
                  >
                    <h4 className="font-semibold text-lg">
                      {room.name}
                    </h4>

                    <p className="text-slate-400 text-sm">
                      {room.subject}
                    </p>

                    <p className="text-slate-500 text-sm mt-2">
                      {room.description}
                    </p>

                    <p className="text-indigo-400 text-sm mt-3">
                      👥 {room.members?.length || 0} Members
                    </p>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Goals */}
          <div className="bg-[#0b1220] border border-slate-800 rounded-2xl p-6">

            <div className="flex justify-between items-center mb-5">
              <h3 className="text-2xl font-semibold">
                Today's Goals
              </h3>

              <button
                onClick={() => setShowGoalModal(true)}
                className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg"
              >
                Add Goal
              </button>
            </div>

            {goals.length === 0 ? (

              <div className="text-center py-12">

                <FiTarget
                  size={40}
                  className="mx-auto text-indigo-400 mb-4"
                />

                <p className="text-slate-300">
                  No goals added yet
                </p>

                <p className="text-slate-500 text-sm mt-2">
                  Set your first study goal today
                </p>

              </div>

            ) : (

              <div className="space-y-4">

                {goals.map((goal) => (

                  <div
                    key={goal._id}
                    className="flex justify-between items-center bg-[#111827] border border-slate-700 rounded-xl p-4"
                  >

                    <div className="flex items-center gap-3">

                      <input
                        type="checkbox"
                        checked={goal.completed}
                        onChange={async () => {
                          await toggleGoal(goal._id);

                          setGoals((prev) =>
                            prev.map((g) =>
                              g._id === goal._id
                                ? { ...g, completed: !g.completed }
                                : g
                            )
                          );
                        }}
                      />

                      <span
                        className={
                          goal.completed
                            ? "line-through text-slate-500"
                            : "text-white"
                        }
                      >
                        {goal.title}
                      </span>

                    </div>

                    <button
                      onClick={async () => {
                        await deleteGoal(goal._id);

                        setGoals((prev) =>
                          prev.filter((g) => g._id !== goal._id)
                        );
                      }}
                      className="text-red-400 hover:text-red-600"
                    >
                      <FiTrash2 />
                    </button>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </div>
      <CreateRoomModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
      <GoalModal
        isOpen={showGoalModal}
        onClose={() => setShowGoalModal(false)}
        onGoalCreated={fetchGoals}
      />
    </div>
  );
}

export default Dashboard;