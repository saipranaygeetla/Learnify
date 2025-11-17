// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import HeroSection from "../components/HeroSection";
import api from "../services/api";

import "swiper/css";
import "swiper/css/pagination";

export default function Home() {
  const navigate = useNavigate();
  const loggedIn = Boolean(localStorage.getItem("jwt_token"));

  const [domains, setDomains] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/domains");
        setDomains(res.data || []);
      } catch (err) {
        console.error("Failed to load domains", err);
      }
    }
    load();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#0b0b12] to-[#111827] text-white">
      <main className="flex-1">

        {/* HERO SECTION */}
        <section className="pt-24 pb-12">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
                Learn skills that matter —
                <span className="text-indigo-400"> Build your future today.</span>
              </h1>

              <p className="text-gray-300 max-w-xl">
                Master skills with structured domains, interactive lessons,
                coding practice, quizzes and real-world projects — all in one platform.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate(loggedIn ? "/dashboard" : "/login")}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold shadow-lg"
                >
                  {loggedIn ? "Go to Dashboard" : "Start Learning"}
                </button>

                <button
                  onClick={() => navigate("/domains")}
                  className="px-5 py-3 border border-gray-700 rounded-lg hover:bg-gray-800 transition text-sm"
                >
                  Browse All Domains →
                </button>
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hidden lg:block"
            >
              <HeroSection />
            </motion.div>
          </div>
        </section>

        {/* DOMAIN SLIDER SECTION */}
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-indigo-300">Popular Domains</h2>

              <button
                onClick={() => navigate("/domains")}
                className="text-indigo-400 hover:underline text-sm"
              >
                View All →
              </button>
            </div>

            {domains.length === 0 ? (
              <p className="text-gray-400">No domains available.</p>
            ) : (
              <Swiper
                modules={[Autoplay, Pagination]}
                pagination={{ clickable: true }}
                autoplay={{ delay: 2500 }}
                loop={true}
                spaceBetween={20}
                breakpoints={{
                  320: { slidesPerView: 1.2 },
                  540: { slidesPerView: 1.7 },
                  768: { slidesPerView: 2.3 },
                  1024: { slidesPerView: 3.2 },
                  1400: { slidesPerView: 4 },
                }}
                className="pb-12"
              >
                {domains.map((d) => (
                  <SwiperSlide key={d.id}>
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      className="bg-[#1b1b25] p-6 rounded-2xl border border-gray-800 shadow-xl cursor-pointer hover:shadow-indigo-500/20 transition-all"
                      onClick={() => navigate(`/domains/${d.id}/modules`)}
                    >
                      <div className="flex items-center justify-center h-28 w-full bg-[#262633] rounded-lg mb-4">
                        <span className="text-gray-500 text-sm">
                          {d.name?.charAt(0).toUpperCase()}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-indigo-300">
                        {d.name}
                      </h3>

                      <p className="text-gray-400 text-sm mt-2">
                        {d.description?.length > 110
                          ? d.description.slice(0, 110) + "..."
                          : d.description || "Start learning this domain"}
                      </p>

                      <button className="mt-4 bg-indigo-600 px-4 py-2 rounded-md text-sm hover:bg-indigo-700">
                        Explore →
                      </button>
                    </motion.div>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>
        </section>

      </main>
    </div>
  );
}
