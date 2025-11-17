// src/pages/Profile.jsx
import { useState, useRef } from "react";
import BackButton from "../components/BackButton";
import { UserAPI } from "../services/api";
import { motion } from "framer-motion";

export default function Profile() {
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [user, setUser] = useState(storedUser);
  const [formData, setFormData] = useState({
    firstName: storedUser.firstName || "",
    lastName: storedUser.lastName || "",
    phoneNumber: storedUser.phoneNumber || "",
  });

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const [avatarPreview, setAvatarPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const fileRef = useRef(null);

  // ------------------------------
  // SAVE PROFILE
  // ------------------------------
  const saveProfile = async () => {
    setSaving(true);
    try {
      const res = await UserAPI.update(user.id, formData);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      alert("Profile updated ✔");
    } catch {
      alert("Failed to update profile");
    }
    setSaving(false);
  };

  // ------------------------------
  // CHANGE PASSWORD
  // ------------------------------
  const changePassword = async () => {
    if (!passwordData.oldPassword || !passwordData.newPassword) {
      return alert("Enter both passwords");
    }

    try {
      const res = await UserAPI.changePassword(user.id, passwordData);
      alert(res.data.message || "Password changed ✔");
      setPasswordData({ oldPassword: "", newPassword: "" });
    } catch {
      alert("Password change failed");
    }
  };

  // ------------------------------
  // AVATAR UPLOAD
  // ------------------------------
  const uploadAvatar = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setAvatarPreview(URL.createObjectURL(file));
    setUploading(true);

    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await UserAPI.uploadAvatar(user.id, fd);
      alert(res.data.message || "Uploaded ✔");
    } catch {
      alert("Upload failed");
    }

    setUploading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-4xl mx-auto">

        <BackButton />

        {/* HEADER */}
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-indigo-300 mb-8"
        >
          👤 Profile Settings
        </motion.h1>

        {/* PROFILE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-900/60 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-gray-800 mb-10"
        >
          {/* Avatar */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative">
              <img
                src={
                  avatarPreview ||
                  user.avatarUrl ||
                  "https://cdn-icons-png.flaticon.com/512/1077/1077012.png"
                }
                className="w-32 h-32 rounded-full border-4 border-indigo-500 shadow-xl object-cover"
              />

              <button
                className="absolute bottom-2 right-2 bg-indigo-600 text-xs px-3 py-1 rounded-md hover:bg-indigo-500 transition"
                onClick={() => fileRef.current.click()}
              >
                {uploading ? "Uploading..." : "Change"}
              </button>

              <input
                ref={fileRef}
                type="file"
                className="hidden"
                accept="image/*"
                onChange={uploadAvatar}
              />
            </div>
          </div>

          {/* BASIC INFO */}
          <h2 className="text-xl font-semibold text-indigo-400 mb-4">
            Basic Information
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <Field
              label="First Name"
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
            />

            <Field
              label="Last Name"
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
            />

            <Field label="Email" value={user.email} disabled />

            <Field
              label="Phone Number"
              value={formData.phoneNumber}
              onChange={(e) =>
                setFormData({ ...formData, phoneNumber: e.target.value })
              }
            />
          </div>

          <div className="flex justify-end mt-6">
            <button
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow"
              onClick={saveProfile}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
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

          <div className="grid md:grid-cols-2 gap-4">
            <Field
              type="password"
              label="Old Password"
              value={passwordData.oldPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, oldPassword: e.target.value })
              }
            />

            <Field
              type="password"
              label="New Password"
              value={passwordData.newPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, newPassword: e.target.value })
              }
            />
          </div>

          <div className="flex justify-end mt-6">
            <button
              className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg shadow"
              onClick={changePassword}
            >
              Update Password
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

// --------------------------------------
// Reusable Field Component
// --------------------------------------
function Field({
  label,
  value,
  onChange,
  disabled = false,
  type = "text",
}) {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-gray-400 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        disabled={disabled}
        onChange={onChange}
        className={`
          bg-gray-900/60 border border-gray-700 p-3 rounded-lg text-gray-200
          focus:ring-2 focus:ring-indigo-500 outline-none transition
          ${disabled ? "opacity-60 cursor-not-allowed" : ""}
        `}
      />
    </div>
  );
}
