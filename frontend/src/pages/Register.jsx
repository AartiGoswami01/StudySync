import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import toast from "react-hot-toast";
import { registerUser } from "../services/User";

function Register() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            await registerUser(formData);

            toast.success("Registration Successful 🎉");

            setTimeout(() => {
                navigate("/");
            }, 1500);

        }
        catch (error) {
            console.log("Register Error:", error.response?.data);

            toast.error(
                error.response?.data?.message || "Registration Failed ❌"
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#050816] flex flex-col items-center justify-center px-4 py-4">

            {/* Logo */}
            <div className="mb-4 text-center">
                <h1 className="text-4xl font-bold text-white">
                    Study<span className="text-indigo-500">Sync</span>
                </h1>

                <p className="text-slate-400 mt-1 text-sm">
                    Your space to learn, collaborate and grow.
                </p>
            </div>

            {/* Card */}
            <div className="w-full max-w-md bg-[#0b1220]/90 border border-slate-800 rounded-2xl p-6 shadow-xl">

                <h2 className="text-3xl font-bold text-center text-white mb-1">
                    Create Account
                </h2>

                <p className="text-center text-slate-400 text-sm mb-5">
                    Join StudySync and start your journey
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Name */}
                    <div>
                        <label className="block text-white mb-1 text-sm font-medium">
                            Full Name
                        </label>

                        <div className="flex items-center bg-[#0f172a] border border-slate-700 rounded-lg px-3">
                            <FiUser className="text-slate-400" />

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-transparent p-3 text-white outline-none text-sm"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-white mb-1 text-sm font-medium">
                            Email
                        </label>

                        <div className="flex items-center bg-[#0f172a] border border-slate-700 rounded-lg px-3">
                            <FiMail className="text-slate-400" />

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email address"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-transparent p-3 text-white outline-none text-sm"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-white mb-1 text-sm font-medium">
                            Password
                        </label>

                        <div className="flex items-center bg-[#0f172a] border border-slate-700 rounded-lg px-3">
                            <FiLock className="text-slate-400" />

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full bg-transparent p-3 text-white outline-none text-sm"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <FiEyeOff className="text-slate-400" />
                                ) : (
                                    <FiEye className="text-slate-400" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-white mb-1 text-sm font-medium">
                            Confirm Password
                        </label>

                        <div className="flex items-center bg-[#0f172a] border border-slate-700 rounded-lg px-3">
                            <FiLock className="text-slate-400" />

                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirm your password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full bg-transparent p-3 text-white outline-none text-sm"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                            >
                                {showConfirmPassword ? (
                                    <FiEyeOff className="text-slate-400" />
                                ) : (
                                    <FiEye className="text-slate-400" />
                                )}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition cursor-pointer"
                    >
                        Register
                    </button>
                </form>

                <div className="flex items-center my-5">
                    <div className="flex-1 border-t border-slate-700"></div>

                    <span className="px-3 text-slate-400 text-sm">
                        Already have an account?
                    </span>

                    <div className="flex-1 border-t border-slate-700"></div>
                </div>

                <p className="text-center">
                    <Link
                        to="/"
                        className="text-indigo-500 hover:text-indigo-400 font-medium"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;