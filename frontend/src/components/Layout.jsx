// src/components/Layout.jsx
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useLocation } from "react-router-dom";
import { useState } from "react";

export default function Layout({ children }) {
  const location = useLocation();

  const hideSidebar = ["/", "/login", "/register", "/thankyou"].includes(
    location.pathname
  );

  // Sidebar open/close state
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex overflow-hidden">

      {/* Sidebar (hidden on public pages) */}
      {!hideSidebar && (
        <Sidebar
          open={sidebarOpen}
          toggle={() => setSidebarOpen(!sidebarOpen)}
        />
      )}

      {/* Main Wrapper */}
      <div className="flex-1 flex flex-col">

        {/* NAVBAR — stays full width always */}
        <Navbar toggle={() => setSidebarOpen(!sidebarOpen)} />

        {/* PAGE CONTENT — shifts when sidebar is open */}
        <main
          className={`
            transition-all duration-300 px-6 py-8
            ${!hideSidebar ? (sidebarOpen ? "ml-60" : "ml-16") : "ml-0"}
          `}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
