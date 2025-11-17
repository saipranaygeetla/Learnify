// src/pages/Domains.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import BackButton from "../components/BackButton";
import { motion } from "framer-motion";

export default function Domains() {
  const navigate = useNavigate();
  const [domains, setDomains] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadDomains() {
      try {
        const res = await api.get("/domains");
        if (active) setDomains(res.data || []);
      } catch (err) {
        if (active) setDomains([]);
      } finally {
        active && setLoading(false);
      }
    }

    loadDomains();
    return () => (active = false);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto p-6 pt-4">

        <BackButton />

        {/* Title */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-indigo-400">
            🌐 Explore Domains
          </h1>
        </div>

        <p className="text-gray-300 mb-8 text-lg">
          Select a domain and begin your structured learning journey.
        </p>

        {/* Loading State */}
        {loading && (
          <div className="text-center text-gray-400 py-20 text-lg">
            Loading domains...
          </div>
        )}

        {/* Empty State */}
        {!loading && domains.length === 0 && (
          <div className="text-center text-gray-400 py-20 text-lg">
            No domains available at the moment.
          </div>
        )}

        {/* Domains Grid */}
        {!loading && domains.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {domains.map((d, index) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => navigate(`/domains/${d.id}/modules`)}
                className="
                  bg-gray-800/60 backdrop-blur-sm
                  p-6 rounded-2xl border border-gray-700/50
                  hover:bg-gray-800 cursor-pointer
                  shadow-lg hover:shadow-indigo-500/10
                  transition-all duration-300 group
                "
              >
                {/* Thumbnail */}
                <div className="
                  h-40 bg-gradient-to-br from-gray-900 to-gray-800
                  flex items-center justify-center rounded-xl mb-5
                  border border-gray-700/40 group-hover:border-indigo-500/40
                ">
                  <span className="text-gray-500 text-sm">No Image</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-indigo-300 group-hover:text-indigo-400 transition">
                  {d.name}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mt-2 line-clamp-3">
                  {d.description || "Explore lessons, modules & projects"}
                </p>

                {/* Button */}
                <button
                  className="
                    mt-4 bg-indigo-600 hover:bg-indigo-700
                    px-4 py-2 rounded-md text-sm transition
                  "
                >
                  Explore →
                </button>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
