// src/pages/Lesson.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import BackButton from "../components/BackButton";
import { motion } from "framer-motion";

export default function Lesson() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  // LOAD LESSON + PROGRESS
  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/lessons/${id}`);
        setLesson(res.data);

        // Progress check
        if (user?.id) {
          const prog = await api.get(`/progress/${user.id}`);
          const found = prog.data.find((p) => p.lesson?.id === id);

          if (found?.status === "completed") setCompleted(true);
        }
      } catch (err) {
        console.error("Failed loading lesson:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  // MARK DONE
  const markCompleted = async () => {
    if (!user) return alert("Please login to save your progress.");

    try {
      await api.post("/progress", {
        userId: user.id,
        lessonId: id,
        status: "completed",
      });

      setCompleted(true);
    } catch (err) {
      console.error(err);
      alert("Failed to save progress.");
    }
  };

  // LOADING STATE
  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading lesson...
      </div>
    );

  if (!lesson)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Lesson not found.
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white pb-20">
      <div className="max-w-4xl mx-auto p-6">

        <BackButton />

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-4xl font-bold text-indigo-300 mb-2 leading-tight">
            {lesson.title}
          </h1>
          <p className="text-gray-400 text-sm">Lesson ID: {lesson.id}</p>
        </motion.div>

        {/* BEAUTIFUL CONTENT CARD */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="
            bg-gray-800/60 backdrop-blur
            border border-gray-700/40
            p-6 rounded-2xl shadow-xl
          "
        >
          {/* VIDEO IF AVAILABLE */}
          {lesson.videoUrl && (
            <div className="mb-6">
              <iframe
                className="w-full h-64 rounded-xl shadow-lg"
                src={lesson.videoUrl.replace("watch?v=", "embed/")}
                allowFullScreen
              />
            </div>
          )}

          {/* TEXT CONTENT */}
          <div className="leading-relaxed text-gray-300 whitespace-pre-line text-lg">
            {lesson.content}
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex justify-between items-center mt-10">
            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-md"
            >
              ← Back
            </button>

            {completed ? (
              <button
                disabled
                className="px-5 py-2 bg-green-600 text-white rounded-md opacity-80 cursor-not-allowed"
              >
                ✓ Completed
              </button>
            ) : (
              <button
                onClick={markCompleted}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md"
              >
                Mark as Completed
              </button>
            )}
          </div>
        </motion.div>

        {/* NEXT / PREVIOUS LESSON PLACEHOLDER (future-ready) */}
        <div className="mt-10 flex justify-between">
          <button className="text-gray-400 hover:text-indigo-300 text-sm">
            ← Previous Lesson
          </button>

          <button className="text-gray-400 hover:text-indigo-300 text-sm">
            Next Lesson →
          </button>
        </div>
      </div>
    </div>
  );
}
