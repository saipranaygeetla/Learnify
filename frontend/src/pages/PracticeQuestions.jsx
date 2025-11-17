// src/pages/PracticeQuestions.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { PracticeAPI, SubtopicAPI } from "../services/api";
import { motion } from "framer-motion";
import Loader from "../components/Loader";
import BackButton from "../components/BackButton";
import Breadcrumb from "../components/Breadcrumb";
import {
  CheckCircle,
  XCircle,
  HelpCircle,
  ArrowRight
} from "lucide-react";

export default function PracticeQuestions() {
  const { id: subtopicId } = useParams();

  const [subtopic, setSubtopic] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [selected, setSelected] = useState({});
  const [result, setResult] = useState({});
  const [loading, setLoading] = useState(true);

  // -------------------------------
  // Load Subtopic + Practice Questions
  // -------------------------------
  useEffect(() => {
    async function load() {
      try {
        const s = await SubtopicAPI.get(subtopicId);
        const q = await PracticeAPI.listBySubtopic(subtopicId);

        setSubtopic(s.data);
        setQuestions(q.data);
      } catch (err) {
        console.error("Failed to load practice questions", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [subtopicId]);

  if (loading) return <Loader />;

  if (!subtopic)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Subtopic not found.
      </div>
    );

  const checkAnswer = (q) => {
    setResult((prev) => ({
      ...prev,
      [q.id]: selected[q.id] === q.answer,
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white pb-20">
      <div className="max-w-4xl mx-auto px-6 py-10">

        <BackButton />

        <Breadcrumb
          items={[
            { label: "Domains", to: "/domains" },
            { label: subtopic.module?.domain?.name || "Domain" },
            { label: subtopic.module?.title || "Module" },
            { label: subtopic.title },
            { label: "Practice Questions" },
          ]}
        />

        <motion.h1
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold mb-4 text-indigo-300"
        >
          🧠 Practice — {subtopic.title}
        </motion.h1>

        <p className="text-gray-400 mb-6">
          Test your understanding with interactive MCQs.
        </p>

        {/* ------------------------- */}
        {/* Empty State */}
        {/* ------------------------- */}
        {questions.length === 0 ? (
          <div className="text-center py-20">
            <HelpCircle size={50} className="mx-auto text-gray-600 mb-3" />
            <p className="text-gray-400">No practice questions added yet.</p>
          </div>
        ) : (
          <div className="space-y-6 mt-6">
            {questions.map((q, index) => (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                className="bg-gray-900/60 backdrop-blur-xl p-6 rounded-xl border border-gray-800 shadow-md"
              >
                {/* Question */}
                <p className="font-semibold text-lg mb-4 text-indigo-300">
                  {index + 1}. {q.question}
                </p>

                {/* Options */}
                <div className="space-y-2">
                  {["A", "B", "C", "D"].map((opt) => {
                    const value = q[`option${opt}`];
                    const active = selected[q.id] === value;
                    const answered = result[q.id] !== undefined;
                    const correct = q.answer === value;

                    return (
                      <label
                        key={opt}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer border transition
                          ${
                            active
                              ? "border-indigo-500 bg-gray-800"
                              : "border-gray-700 hover:bg-gray-800"
                          }
                          ${
                            answered &&
                            (correct
                              ? "border-green-500 bg-green-900/20"
                              : active
                              ? "border-red-500 bg-red-900/20"
                              : "")
                          }
                        `}
                      >
                        <input
                          type="radio"
                          name={`q-${q.id}`}
                          className="form-radio text-indigo-500"
                          checked={active}
                          onChange={() =>
                            setSelected((prev) => ({ ...prev, [q.id]: value }))
                          }
                        />
                        <span className="text-gray-200">{value}</span>
                      </label>
                    );
                  })}
                </div>

                {/* Check Answer Button */}
                <button
                  onClick={() => checkAnswer(q)}
                  className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md shadow"
                >
                  Check Answer
                </button>

                {/* Result */}
                {result[q.id] !== undefined && (
                  <div className="mt-4 flex items-center gap-2">
                    {result[q.id] ? (
                      <span className="flex items-center gap-2 text-green-400 font-semibold">
                        <CheckCircle size={20} /> Correct! 🎉
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 text-red-400 font-semibold">
                        <XCircle size={20} /> Wrong Answer ❌
                      </span>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-10">
          <Link
            to={`/modules/${subtopic.module?.id}/lessons`}
            className="inline-flex items-center gap-1 text-indigo-400 hover:underline"
          >
            ← Back to Lessons
          </Link>
        </div>
      </div>
    </div>
  );
}
