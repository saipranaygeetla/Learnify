// src/pages/Settings.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import api from "../services/api";
import BackButton from "../components/BackButton";

export default function Settings() {
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
  });

  // Load user from localStorage
  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "{}");
    setUser(u);
  }, []);

  // Save profile info
  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const token = localStorage.getItem("jwt_token");

      const res = await api.put(`/users/${user.id}`, user, {
        headers: { Authorization: `Bearer ${token}` },
      });

      localStorage.setItem("user", JSON.stringify(res.data.user));
      setMessage("✔ Profile updated successfully!");
    } catch {
      setMessage("❌ Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // Change password
  const changePassword = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      await api.post(`/users/${user.id}/change-password`, passwords);
      setMessage("🔐 Password updated successfully");
      setPasswords({ oldPassword: "", newPassword: "" });
    } catch {
      setMessage("❌ Failed to change password");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-3xl mx-auto">

        <BackButton label="Back" />

        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-indigo-300 mb-8"
        >
          ⚙ Account Settings
        </motion.h1>

        {/* PROFILE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-900/60 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-gray-800 mb-10"
        >
          <h2 className="text-xl font-semibold text-indigo-400 mb-4">
            Profile Information
          </h2>

          <form onSubmit={saveProfile} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                placeholder="First Name"
                value={user.firstName}
                onChange={(e) => setUser({ ...user, firstName: e.target.value })}
              />

              <Field
                placeholder="Last Name"
                value={user.lastName}
                onChange={(e) => setUser({ ...user, lastName: e.target.value })}
              />
            </div>

            <Field value={user.email} disabled placeholder="Email" />

            <Field
              placeholder="Phone Number"
              value={user.phoneNumber || ""}
              onChange={(e) =>
                setUser({ ...user, phoneNumber: e.target.value })
              }
            />

            <button
              type="submit"
              disabled={saving}
              className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg shadow font-semibold transition"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </motion.div>

        {/* PASSWORD CARD */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-gray-900/60 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-gray-800"
        >
          <h2 className="text-xl font-semibold text-indigo-400 mb-4">
            🔒 Change Password
          </h2>

          <form onSubmit={changePassword} className="space-y-5">
            <Field
              type="password"
              placeholder="Old Password"
              value={passwords.oldPassword}
              onChange={(e) =>
                setPasswords({ ...passwords, oldPassword: e.target.value })
              }
            />

            <Field
              type="password"
              placeholder="New Password"
              value={passwords.newPassword}
              onChange={(e) =>
                setPasswords({ ...passwords, newPassword: e.target.value })
              }
            />

            <button
              type="submit"
              disabled={saving}
              className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-lg shadow font-semibold"
            >
              {saving ? "Updating..." : "Update Password"}
            </button>
          </form>
        </motion.div>

        {/* MESSAGE */}
        {message && (
          <p className="text-center text-indigo-300 mt-6">{message}</p>
        )}
      </div>
    </div>
  );
}

// -------------------------------------------------------
// Reusable Input Field Component
// -------------------------------------------------------
function Field({ placeholder, value, onChange, disabled = false, type = "text" }) {
  return (
    <input
      type={type}
      disabled={disabled}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`
        w-full bg-gray-900/60 border border-gray-700 p-3 rounded-lg text-gray-200
        focus:ring-2 focus:ring-indigo-500 outline-none transition
        ${disabled ? "opacity-60 cursor-not-allowed" : ""}
      `}
    />
  );
}
