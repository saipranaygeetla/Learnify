// src/components/Sidebar.jsx
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Layers,
  User,
  GraduationCap,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Sidebar({ open, toggle }) {
  const location = useLocation();

  const menus = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/domains", label: "Domains", icon: Layers },
    { to: "/profile", label: "Profile", icon: User },
    { to: "/certificates", label: "Certificates", icon: GraduationCap },
    { to: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div
      className={`
        fixed top-0 left-0 h-screen z-50
        bg-slate-900/95 backdrop-blur-md
        border-r border-slate-800
        transition-all duration-300 ease-in-out
        flex flex-col
        ${open ? "w-60" : "w-16"}
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-3 border-b border-slate-800">
        <span
          className={`
            font-bold text-indigo-400 text-lg
            transition-all duration-300
            ${open ? "opacity-100" : "opacity-0"}
          `}
        >
          Learnify
        </span>

        <button
          onClick={toggle}
          className="p-2 rounded-md hover:bg-slate-800 transition"
        >
          {open ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      {/* Menu */}
      <div className="mt-4 flex flex-col gap-2 px-2">
        {menus.map(({ to, label, icon: Icon }) => {
          const active = location.pathname === to;

          return (
            <Link
              key={to}
              to={to}
              className={`
                relative group flex items-center gap-4 py-3 px-3 rounded-lg
                transition-colors duration-200
                ${active
                  ? "bg-indigo-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"}
              `}
            >
              {/* Active Indicator */}
              {active && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-400 rounded-r-md" />
              )}

              <Icon size={20} />

              {/* Label */}
              <span
                className={`
                  text-sm font-medium whitespace-nowrap
                  transition-all duration-300
                  ${open ? "opacity-100" : "opacity-0 w-0 overflow-hidden"}
                `}
              >
                {label}
              </span>

              {/* Tooltip */}
              {!open && (
                <span
                  className="
                    absolute left-16 p-2 rounded-md
                    bg-slate-800 text-white text-xs shadow-lg
                    opacity-0 group-hover:opacity-100
                    transition whitespace-nowrap z-50
                  "
                >
                  {label}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
