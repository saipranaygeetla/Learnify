// src/pages/Modules.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import api from "../services/api";
import { motion } from "framer-motion";

export default function Modules() {
  const { domainId } = useParams();
  const [domain, setDomain] = useState(null);
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    async function loadData() {
      try {
        const d = await api.get(`/domains/${domainId}`);
        setDomain(d.data);

        const m = await api.get(`/modules/by-domain/${domainId}`);
        setModules(m.data);
      } catch (err) {
        console.error("Failed to load modules:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [domainId]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-300">
        Loading modules...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="max-w-6xl mx-auto p-6">

        <BackButton />

        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-indigo-400">
            {domain ? domain.name : "Modules"}
          </h1>
          <p className="text-gray-400 mt-1">
            A structured set of topics to master this domain.
          </p>
        </div>

        {/* Empty State */}
        {modules.length === 0 ? (
          <div className="text-center text-gray-400 py-20">
            No modules found for this domain.
          </div>
        ) : (
          <div className="grid gap-6">
            {modules.map((m, index) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="
                  bg-gray-800/60 backdrop-blur-sm
                  p-6 rounded-2xl border border-gray-700/40
                  hover:bg-gray-800 hover:border-indigo-500/40
                  shadow-lg hover:shadow-indigo-500/10
                  transition-all duration-300 cursor-pointer
                "
                onClick={() => navigate(`/modules/${m.id}/lessons`)}
              >
                <div className="flex justify-between items-start gap-4">

                  {/* LEFT */}
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-indigo-300">
                      {m.title}
                    </h2>
                    <p className="text-gray-300 mt-2 line-clamp-3">
                      {m.description || "This module contains multiple lessons to guide your learning."}
                    </p>
                  </div>

                  {/* RIGHT BUTTON */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // prevent card click
                      navigate(`/modules/${m.id}/lessons`);
                    }}
                    className="
                      bg-indigo-600 hover:bg-indigo-700
                      px-4 py-2 rounded-md text-sm shadow
                      transition
                    "
                  >
                    View Lessons →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
