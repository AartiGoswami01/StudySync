import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { loginUser } from "../services/User";
import toast from "react-hot-toast";

function Login() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = await loginUser(formData);

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data));

            toast.success("Login Successful 🎉");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

            localStorage.setItem("userId", data._id);
            localStorage.setItem("userName", data.name);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Invalid Email or Password ❌"
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#050816] flex flex-col items-center justify-center px-4">

            <div className="mb-4 text-center">
                <h1 className="text-4xl font-bold text-white">
                    Study<span className="text-indigo-500">Sync</span>
                </h1>

                <p className="text-slate-400 mt-1 text-sm">
                    Welcome back!
                </p>
            </div>

            <div className="w-full max-w-md bg-[#0b1220]/90 border border-slate-800 rounded-2xl p-6 shadow-xl">

                <h2 className="text-3xl font-bold text-center text-white mb-1">
                    Login
                </h2>

                <p className="text-center text-slate-400 text-sm mb-5">
                    Continue your learning journey
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block text-white mb-1 text-sm font-medium">
                            Email
                        </label>

                        <div className="flex items-center bg-[#0f172a] border border-slate-700 rounded-lg px-3">
                            <FiMail className="text-slate-400" />

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-transparent p-3 text-white outline-none text-sm"
                            />
                        </div>
                    </div>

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

                    <button
                        type="submit"
                        className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition cursor-pointer"
                    >
                        Login
                    </button>
                </form>

                <div className="flex items-center my-5">
                    <div className="flex-1 border-t border-slate-700"></div>

                    <span className="px-3 text-slate-400 text-sm">
                        Don't have an account?
                    </span>

                    <div className="flex-1 border-t border-slate-700"></div>
                </div>

                <p className="text-center">
                    <Link
                        to="/register"
                        className="text-indigo-500 hover:text-indigo-400 font-medium"
                    >
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Login;