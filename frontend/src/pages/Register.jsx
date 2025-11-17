// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthAPI } from "../services/api";
import { motion } from "framer-motion";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await AuthAPI.register(form);

      navigate(
        "/thankyou?name=" + encodeURIComponent(form.firstName)
      );
    } catch (err) {
      alert(
        err.response?.data?.error ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-950 to-gray-900 text-white px-4">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800"
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-400">
          Create an Account ✨
        </h1>

        <form onSubmit={submit} className="space-y-4">
          {/* First Name */}
          <input
            type="text"
            name="firstName"
            value={form.firstName}
            onChange={change}
            placeholder="First Name"
            required
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          {/* Last Name */}
          <input
            type="text"
            name="lastName"
            value={form.lastName}
            onChange={change}
            placeholder="Last Name"
            required
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          {/* Phone */}
          <input
            type="text"
            name="phoneNumber"
            value={form.phoneNumber}
            onChange={change}
            placeholder="Phone Number"
            required
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={change}
            placeholder="Email"
            required
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={change}
            placeholder="Password"
            required
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition py-2.5 rounded-lg font-semibold mt-2"
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="text-gray-400 text-center text-sm mt-4">
          Already have an account?{" "}
          <span
            className="text-indigo-400 cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </motion.div>
    </div>
  );
}
