import socket from "../socket";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AddNoteModal from "../components/AddNoteModal";
import { getRoomById, joinRoom, leaveRoom, getNotes, createNote, deleteNote, createSession, getMessages } from "../services/user";
import toast from "react-hot-toast";
import { FiArrowLeft, FiUsers, FiMessageCircle, FiFileText, FiClock, FiUpload } from "react-icons/fi";
import Swal from "sweetalert2";

function Room() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [room, setRoom] = useState(null);
    const [notes, setNotes] = useState([]);
    const [showNoteModal, setShowNoteModal] = useState(false);
    const userId = localStorage.getItem("userId");
    const [studyTime, setStudyTime] = useState(25);
    const [timeLeft, setTimeLeft] = useState(studyTime * 60);
    const [isRunning, setIsRunning] = useState(false);
    const [sessionCompleted, setSessionCompleted] = useState(false);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const minutes = Math.floor(timeLeft / 60);
    const user = JSON.parse(localStorage.getItem("user"));
    const seconds = timeLeft % 60;
    const handleStart = () => {
        setIsRunning(true);
    };

    const handlePause = () => {
        setIsRunning(false);
    };

    const handleReset = () => {
        setIsRunning(false);
        setSessionCompleted(false);
        setTimeLeft(studyTime * 60);
    };

    const isMember = room?.members?.some(
        (member) => member._id === userId
    );

    useEffect(() => {
        const fetchRoom = async () => {
            try {
                const data = await getRoomById(id);
                setRoom(data);
            } catch (err) {
                console.log(err);
            }
        };

        const fetchNotes = async () => {
            try {
                const data = await getNotes(id);
                setNotes(data);
            } catch (error) {
                console.log(error);
            }
        };

        const fetchMessages = async () => {
            try {
                const data = await getMessages(id);
                setMessages(data);
            } catch (error) {
                console.log(error);
            }
        };

        fetchRoom();
        fetchNotes();
        fetchMessages();
    }, [id]);

    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    setIsRunning(false);
                    setSessionCompleted(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isRunning]);

    useEffect(() => {
        if (!sessionCompleted) return;

        const saveSession = async () => {
            try {
                await createSession(studyTime);

                alert("🎉 Congratulations!\n\nYour study session is complete.");
            } catch (error) {
                console.log(error);
            }

            setSessionCompleted(false);
        };

        saveSession();

    }, [sessionCompleted]);

    useEffect(() => {
        const handleConnect = () => {
            console.log("Connected:", socket.id);
            console.log("Joining room:", id);

            socket.emit("join-room", id);
        };

        if (socket.connected) {
            handleConnect();
        } else {
            socket.on("connect", handleConnect);
        }

        return () => {
            socket.off("connect", handleConnect);
        };
    }, [id]);

    useEffect(() => {
        socket.on("receive-message", (data) => {
            setMessages((prev) => [...prev, data]);
        });

        return () => {
            socket.off("receive-message");
        };
    }, []);

    const handleJoinRoom = async () => {
        try {
            const updatedRoom = await joinRoom(id);

            toast.success("Joined Room Successfully 🎉");

            setRoom(updatedRoom);

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to join room"
            );
        }
    };

    const handleLeaveRoom = async () => {
        try {
            const updatedRoom = await leaveRoom(id);

            setRoom(updatedRoom);

            toast.success("Left Room Successfully 👋");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to leave room"
            );
        }
    };

    const handleCreateNote = async (formData) => {
        try {

            // Add room id to existing FormData
            formData.set("room", id);

            await createNote(formData);

            toast.success("Note Added Successfully 📄");

            const updatedNotes = await getNotes(id);
            setNotes(updatedNotes);

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to add note"
            );
        }
    };

    const handleDeleteNote = async (id) => {
        const result = await Swal.fire({
            title: "Delete PDF?",
            text: "This PDF will be permanently deleted.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Delete",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#6366f1",
            background: "#0b1220",
            color: "#fff",
        });

        if (!result.isConfirmed) return;

        try {
            await deleteNote(id);

            toast.success("PDF deleted successfully 🗑️");

            const updatedNotes = await getNotes(room._id);
            setNotes(updatedNotes);

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to delete PDF"
            );
        }
    };

    const sendMessage = () => {
        if (!message.trim()) return;

        socket.emit("send-message", {
            roomId: id,
            message,
            sender: user?.name || "Anonymous",
        });

        setMessage("");
    };

    if (!room)
        return (
            <div className="min-h-screen bg-[#050816] flex items-center justify-center text-white text-2xl">
                Loading...
            </div>
        );

    return (
        <div className="min-h-screen bg-[#050816] text-white">

            {/* Header */}

            <div className="border-b border-slate-800 px-10 py-6 flex justify-between items-center">

                <button
                    onClick={() => navigate("/dashboard")}
                    className="flex items-center gap-2 text-slate-300 hover:text-white"
                >
                    <FiArrowLeft />
                    Dashboard
                </button>

                {isMember ? (
                    <button
                        onClick={handleLeaveRoom}
                        className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
                    >
                        Leave Room
                    </button>
                ) : (
                    <button
                        onClick={handleJoinRoom}
                        className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-lg"
                    >
                        Join Room
                    </button>
                )}

            </div>

            <div className="max-w-7xl mx-auto px-8 py-8">

                {/* Room Info */}

                <div className="bg-[#0b1220] border border-slate-800 rounded-2xl p-8 mb-8">

                    <h1 className="text-5xl font-bold">
                        {room.name}
                    </h1>

                    <p className="text-indigo-400 text-xl mt-4">
                        {room.subject}
                    </p>

                    <p className="text-slate-400 mt-5">
                        {room.description}
                    </p>

                    <div className="flex items-center gap-2 mt-6 text-indigo-400">
                        <FiUsers />
                        {room.members.length} Members
                    </div>

                </div>

                {/* Members + Chat */}

                <div className="grid lg:grid-cols-3 gap-6 mb-8">

                    {/* Members */}

                    <div className="bg-[#0b1220] border border-slate-800 rounded-2xl p-6">

                        <h2 className="text-2xl font-semibold flex items-center gap-2 mb-5">
                            <FiUsers />
                            Members
                        </h2>

                        {room.members.map((member) => {
                            console.log(member);

                            return (
                                <div
                                    key={member._id}
                                    className="flex items-center gap-3 border-b border-slate-800 py-3"
                                >
                                    <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center">
                                        {member.name?.charAt(0) || "U"}
                                    </div>

                                    <div>
                                        <p>{member.name || "Unknown User"}</p>

                                        <p className="text-slate-500 text-sm">
                                            {member.email || "No Email"}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}

                    </div>

                    {/* Chat */}

                    <div className="lg:col-span-2 bg-[#0b1220] border border-slate-800 rounded-2xl p-6">

                        <h2 className="text-2xl font-semibold flex items-center gap-2 mb-5">
                            <FiMessageCircle />
                            Live Chat
                        </h2>

                        <div className="flex flex-col h-[350px]">

                            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                                {messages.map((msg, index) => (
                                    <div
                                        key={index}
                                        className="bg-[#111827] rounded-lg p-3"
                                    >
                                        <p className="text-indigo-400 font-semibold">
                                            {msg.sender}
                                        </p>

                                        <p className="text-white">
                                            {msg.message}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Type a message..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") sendMessage();
                                    }}
                                    className="flex-1 bg-[#111827] border border-slate-700 rounded-lg p-3 text-white"
                                />

                                <button
                                    onClick={sendMessage}
                                    className="bg-indigo-600 hover:bg-indigo-700 px-5 rounded-lg"
                                >
                                    Send
                                </button>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Notes */}

                <div className="bg-[#0b1220] border border-slate-800 rounded-2xl p-6 mt-8">

                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-2xl font-bold">
                            Study Notes
                        </h2>

                        <button
                            onClick={() => setShowNoteModal(true)}
                            className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg"
                        >
                            Add Note
                        </button>
                    </div>

                    {notes.length === 0 ? (

                        <p className="text-slate-400">
                            No notes available.
                        </p>

                    ) : (

                        <div className="space-y-4">

                            {notes.map((note) => (

                                <div
                                    key={note._id}
                                    className="bg-[#111827] border border-slate-700 rounded-xl p-4"
                                >
                                    <h3 className="text-lg font-semibold">
                                        {note.title}
                                    </h3>

                                    <a
                                        href={note.fileUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-indigo-400 hover:underline"
                                    >
                                        📄 View PDF
                                    </a>

                                    {note.uploadedBy?._id === userId && (
                                        <button
                                            onClick={() => handleDeleteNote(note._id)}
                                            className="block mt-2 text-red-400 hover:text-red-500"
                                        >
                                            🗑 Delete PDF
                                        </button>
                                    )}

                                    <p className="text-sm text-indigo-400 mt-3">
                                        By {note.uploadedBy?.name}
                                    </p>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

                {/* Timer */}

                <div className="bg-[#0b1220] border border-slate-800 rounded-2xl p-8 text-center">

                    <h2 className="text-2xl font-semibold flex justify-center items-center gap-2 mb-8">
                        <FiClock />
                        Pomodoro Timer
                    </h2>

                    <div className="mb-6">
                        <label className="block text-slate-300 mb-2">
                            Study Duration (minutes)
                        </label>

                        <input
                            type="number"
                            min="1"
                            max="180"
                            value={studyTime}
                            onChange={(e) => {
                                const value = Number(e.target.value);
                                setStudyTime(value);
                                setTimeLeft(value * 60);
                            }}
                            disabled={isRunning}
                            className="w-32 mx-auto text-center bg-[#111827] border border-slate-700 rounded-lg p-2 text-white"
                        />
                    </div>

                    <div className="text-7xl font-bold mb-8">
                        {String(minutes).padStart(2, "0")}:
                        {String(seconds).padStart(2, "0")}
                    </div>

                    <div className="flex justify-center gap-4">

                        <button
                            onClick={handleStart}
                            disabled={isRunning}
                            className="bg-green-600 hover:bg-green-700 disabled:opacity-50 px-6 py-3 rounded-lg"
                        >
                            Start
                        </button>

                        <button
                            onClick={handlePause}
                            className="bg-yellow-600 hover:bg-yellow-700 px-6 py-3 rounded-lg"
                        >
                            Pause
                        </button>

                        <button
                            onClick={handleReset}
                            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
                        >
                            Reset
                        </button>

                    </div>

                </div>

            </div>

            <AddNoteModal
                isOpen={showNoteModal}
                onClose={() => setShowNoteModal(false)}
                onSave={handleCreateNote}
                roomId={id}
            />

        </div>
    );
}

export default Room;