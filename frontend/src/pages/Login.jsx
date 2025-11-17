import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { Mail, Lock, LogIn } from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", form);

      localStorage.setItem("jwt_token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-950 to-gray-900 px-4">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-800"
      >
        {/* Header */}
        <h1 className="text-3xl font-extrabold text-center">
          <span className="text-indigo-400">Welcome Back</span>
        </h1>
        <p className="text-gray-400 text-center mt-1 mb-8">
          Sign in to continue your learning journey 🚀
        </p>

        {/* Form */}
        <form onSubmit={submit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <div className="flex items-center gap-2 mt-1 bg-gray-800 px-3 py-3 rounded-lg border border-gray-700 focus-within:border-indigo-500">
              <Mail size={18} className="text-gray-400" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={change}
                required
                placeholder="Enter your email"
                className="bg-transparent flex-1 outline-none text-gray-200"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <div className="flex items-center gap-2 mt-1 bg-gray-800 px-3 py-3 rounded-lg border border-gray-700 focus-within:border-indigo-500">
              <Lock size={18} className="text-gray-400" />
              <input
                type="password"
                name="password"
                required
                value={form.password}
                onChange={change}
                placeholder="Enter your password"
                className="bg-transparent flex-1 outline-none text-gray-200"
              />
            </div>
          </div>

          {/* Login Button */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition py-3 rounded-xl font-semibold flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
          >
            <LogIn size={18} />
            {loading ? "Logging in..." : "Login"}
          </motion.button>
        </form>

        {/* Register Redirect */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-indigo-400 hover:underline">
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
