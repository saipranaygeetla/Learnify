// src/pages/ThankYou.jsx
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function ThankYou() {
  const navigate = useNavigate();
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const name = query.get("name") || "Learner";

  useEffect(() => {
    const timer = setTimeout(() => navigate("/login"), 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 text-white px-4">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-xl text-center max-w-md w-full border border-gray-700">
        <h1 className="text-3xl font-bold text-indigo-400 mb-4">
          🎉 You're all set, {name}!
        </h1>

        <p className="text-gray-300 mb-6">
          Your registration was successful.
          Redirecting you to login...
        </p>

        <button
          onClick={() => navigate("/login")}
          className="bg-indigo-600 hover:bg-indigo-700 px-6 py-2 rounded-md text-white font-medium transition"
        >
          Go to Login →
        </button>
      </div>
    </div>
  );
}
