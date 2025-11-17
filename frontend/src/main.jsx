// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import "./index.css";

/* Swiper CSS (VERY IMPORTANT) */
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

/* Pages */
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ThankYou from "./pages/ThankYou.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Domains from "./pages/Domains.jsx";
import Modules from "./pages/Modules.jsx";
import Subtopics from "./pages/Subtopics.jsx";
import Lesson from "./pages/Lesson.jsx";
import Certificates from "./pages/Certificates.jsx";
import Profile from "./pages/Profile.jsx";
import Settings from "./pages/Settings.jsx";
import PracticeQuestions from "./pages/PracticeQuestions.jsx";
import CodingQuestions from "./pages/CodingQuestions.jsx";

/* ProtectedRoute */
import ProtectedRoute from "./components/ProtectedRoute.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        {/* Public Routes */}
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="thankyou" element={<ThankYou />} />

        {/* Private Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="domains" element={<Domains />} />
          <Route path="domains/:id/modules" element={<Modules />} />
          <Route path="modules/:id/lessons" element={<Subtopics />} />
          <Route path="lesson/:id" element={<Lesson />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="learn/subtopics/:id/practice" element={<PracticeQuestions />} />
          <Route path="learn/subtopics/:id/coding" element={<CodingQuestions />} />
        </Route>
      </Route>
    </Routes>
  </BrowserRouter>
);
