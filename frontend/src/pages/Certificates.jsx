// src/pages/Certificates.jsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BackButton from "../components/BackButton";
import api from "../services/api";

export default function Certificates() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.id) {
      setError("You must be logged in to view certificates.");
      setLoading(false);
      return;
    }

    api
      .get(`/certificates/user/${user.id}`)
      .then((res) => setCertificates(res.data || []))
      .catch(() => setError("Failed to fetch certificates."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-6xl mx-auto">

        <BackButton />

        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold mb-2 text-indigo-300"
        >
          🎓 Your Certificates
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-gray-300 mb-8"
        >
          View, download, and share your achievements.
        </motion.p>

        {/* Loading State */}
        {loading && (
          <div className="text-center text-gray-400 py-20 animate-pulse">
            Loading certificates...
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-red-400 py-20"
          >
            {error}
          </motion.div>
        )}

        {/* No Certificates */}
        {!loading && !error && certificates.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-400 text-lg">
              You haven't earned any certificates yet.
            </p>
            <p className="text-indigo-300 mt-1">
              Keep learning — your achievements will appear here!
            </p>
          </motion.div>
        )}

        {/* Certificate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="
                bg-gray-900/60 backdrop-blur-xl p-6 rounded-2xl
                border border-gray-800 shadow-xl hover:shadow-indigo-500/20
                transition cursor-pointer
              "
            >
              <h2 className="text-xl font-semibold text-indigo-300 mb-2">
                {cert.title}
              </h2>

              <p className="text-gray-300 text-sm">
                <strong>Course:</strong> {cert.courseName}
              </p>

              <p className="text-gray-300 text-sm mt-1">
                <strong>Status:</strong>{" "}
                <span className="text-green-400">Completed</span>
              </p>

              <p className="text-xs text-gray-500 mt-2">
                <strong>Issued:</strong>{" "}
                {new Date(cert.completedAt).toLocaleDateString()}
              </p>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => alert("Download feature coming soon")}
                  className="
                    bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md
                    text-sm shadow transition
                  "
                >
                  Download
                </button>

                <button
                  onClick={() => alert("Share feature coming soon")}
                  className="
                    bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-md
                    text-sm shadow transition
                  "
                >
                  Share
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
