// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProgressAPI } from "../services/api";
import { motion } from "framer-motion";
import {
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  Award,
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [progressPercent, setProgressPercent] = useState(0);
  const [progressList, setProgressList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch user progress
  useEffect(() => {
    if (!user) return;

    ProgressAPI.userProgress(user.id)
      .then((res) => {
        const all = res.data || [];
        setProgressList(all);

        const completed = all.filter((p) => p.status === "completed").length;
        const percent = all.length ? Math.round((completed / all.length) * 100) : 0;
        setProgressPercent(percent);
      })
      .finally(() => setLoading(false));
  }, []);

  // Continue learning logic
  const continueLesson = (() => {
    if (!progressList.length) return null;

    const inProgress = progressList.find((p) => p.status === "in_progress");
    if (inProgress) return inProgress.lesson;

    const sorted = [...progressList].sort(
      (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
    );
    return sorted[0]?.lesson;
  })();

  // Recently completed
  const recent = progressList.filter((p) => p.status === "completed").slice(0, 5);

  // Circle progress setup
  const circleSize = 130;
  const stroke = 10;
  const radius = (circleSize - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="min-h-screen px-6 py-8
      bg-gradient-to-br from-[#0c0f1a] via-[#111425] to-[#0b0d17] text-white">
      <div className="max-w-7xl mx-auto">

        {/* -------------------------------------------------- */}
        {/* HEADER HERO */}
        {/* -------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl"
        >
          <h1 className="text-3xl font-bold">
            Welcome back,{" "}
            <span className="text-indigo-400">{user?.firstName} 👋</span>
          </h1>
          <p className="text-gray-400 mt-1">
            Let’s continue your learning journey. Progress saves automatically.
          </p>

          <div className="mt-4 flex gap-3">
            <button
              onClick={() => navigate("/domains")}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow"
            >
              Browse Domains
            </button>
            <button
              onClick={() => navigate("/certificates")}
              className="px-5 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg"
            >
              Certificates
            </button>
          </div>
        </motion.div>

        {/* -------------------------------------------------- */}
        {/* TOP GRID */}
        {/* -------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* PROGRESS CIRCLE */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow">
            <div className="flex justify-center">
              <svg width={circleSize} height={circleSize} className="-rotate-90">
                <circle
                  cx={circleSize / 2}
                  cy={circleSize / 2}
                  r={radius}
                  stroke="#1f2337"
                  strokeWidth={stroke}
                  fill="none"
                />
                <circle
                  cx={circleSize / 2}
                  cy={circleSize / 2}
                  r={radius}
                  stroke="#6366f1"
                  strokeWidth={stroke}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={`${circumference} ${circumference}`}
                  strokeDashoffset={offset}
                  style={{ transition: "stroke-dashoffset 0.6s ease" }}
                />
                <text
                  x="50%"
                  y="50%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  fill="#e5e7eb"
                  fontSize="20"
                >
                  {progressPercent}%
                </text>
              </svg>
            </div>

            <h3 className="text-center mt-4 text-xl font-semibold text-indigo-300">
              Your Progress
            </h3>
            <p className="text-center text-gray-400 mt-1">
              {progressList.length} lessons tracked
            </p>
          </div>

          {/* CONTINUE LEARNING */}
          <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow">
            <h2 className="text-xl font-semibold text-indigo-300 mb-3">
              Continue Learning
            </h2>

            {loading ? (
              <p className="text-gray-400">Loading...</p>
            ) : continueLesson ? (
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-400 text-sm flex items-center gap-1">
                    <Clock size={14} /> Last opened
                  </p>

                  <h3 className="text-lg font-semibold mt-1">{continueLesson.title}</h3>
                  <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                    {continueLesson.content?.slice(0, 160)}
                  </p>
                </div>

                <button
                  onClick={() => navigate(`/lesson/${continueLesson.id}`)}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow flex items-center gap-2"
                >
                  Resume <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <div className="text-gray-400">
                You haven't started.{" "}
                <button
                  className="text-indigo-300 underline"
                  onClick={() => navigate("/domains")}
                >
                  Start learning →
                </button>
              </div>
            )}
          </div>
        </div>

        {/* -------------------------------------------------- */}
        {/* RECENTLY COMPLETED */}
        {/* -------------------------------------------------- */}
        <div className="mt-8 bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-indigo-300">
              Recently Completed
            </h2>
            <p className="text-xs text-gray-400">Auto-synced</p>
          </div>

          {recent.length === 0 ? (
            <p className="text-gray-400">No lessons completed yet.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recent.map((p) => (
                <div
                  key={p.id}
                  className="bg-gray-900/40 border border-white/10 p-4 rounded-xl"
                >
                  <div className="text-xs text-gray-400">
                    {new Date(
                      p.completedAt || p.updatedAt || p.createdAt
                    ).toLocaleDateString()}
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <CheckCircle2 size={18} className="text-green-400" />
                    <h3 className="font-semibold">{p.lesson?.title}</h3>
                  </div>

                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                    {p.lesson?.content?.slice(0, 100)}
                  </p>

                  <button
                    onClick={() => navigate(`/lesson/${p.lesson?.id}`)}
                    className="text-indigo-300 text-sm mt-2"
                  >
                    Open →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* -------------------------------------------------- */}
        {/* ACTIVITY GRAPH PLACEHOLDER */}
        {/* -------------------------------------------------- */}
        <div className="mt-8 bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow">
          <h3 className="text-md font-semibold text-indigo-300 mb-2">
            Activity (Last 7 Days)
          </h3>
          <div className="h-28 bg-gradient-to-r from-indigo-700 to-purple-700 rounded-lg opacity-20"></div>
        </div>

      </div>
    </div>
  );
}
