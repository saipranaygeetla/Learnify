// src/pages/Subtopics.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import BackButton from "../components/BackButton";
import { motion } from "framer-motion";

export default function Subtopics() {
  const { id: moduleId } = useParams();
  const [lessons, setLessons] = useState([]);
  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const moduleRes = await api.get(`/modules/${moduleId}`);
        setModule(moduleRes.data);

        const lessonsRes = await api.get(`/modules/${moduleId}/lessons`);
        setLessons(lessonsRes.data || []);
      } catch (err) {
        console.error("Failed loading module or lessons:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [moduleId]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-300">
        Loading lessons...
      </div>
    );

  if (!module)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Module not found.
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="max-w-6xl mx-auto p-6">

        <BackButton />

        {/* PAGE HEADER */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-indigo-400">
            {module.title}
          </h1>
          <p className="text-gray-300 mt-2">
            {module.description || "Explore the lessons in this module."}
          </p>
        </div>

        {/* EMPTY STATE */}
        {lessons.length === 0 ? (
          <p className="text-gray-400 text-center mt-10">
            No lessons added yet.
          </p>
        ) : (
          <div className="grid gap-5">
            {lessons.map((lesson, index) => (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="
                  bg-gray-800/60
                  backdrop-blur
                  border border-gray-700/40
                  p-6 rounded-2xl
                  hover:bg-gray-800
                  hover:border-indigo-500/40
                  hover:shadow-indigo-500/10
                  shadow-md
                  transition-all duration-300
                "
              >
                <div className="flex justify-between items-start gap-6">

                  {/* LESSON INFO */}
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-indigo-300">
                      {index + 1}. {lesson.title}
                    </h2>
                    <p className="text-gray-400 mt-2 line-clamp-3">
                      {lesson.content?.slice(0, 160) ||
                        lesson.description ||
                        "Lesson overview"}
                    </p>
                  </div>

                  {/* OPEN BUTTON */}
                  <Link
                    to={`/lesson/${lesson.id}`}
                    className="
                      bg-indigo-600 hover:bg-indigo-700
                      px-4 py-2 rounded-lg text-sm
                      shadow transition
                    "
                  >
                    Open →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
