// src/components/Navbar.jsx
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";

export default function Navbar({ toggle }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const logout = () => {
    localStorage.removeItem("jwt_token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav
      className="
        sticky top-0 z-50
        backdrop-blur-md bg-slate-900/80
        border-b border-slate-800
        shadow-lg
        py-3
        flex items-center
        /* ↓↓↓ REMOVE left padding so it aligns with sidebar */
        pl-0 pr-6
      "
    >
      {/* Sidebar Toggle Button */}
      <button
        onClick={toggle}
        className="
          mr-4 p-2
          rounded-md
          hover:bg-slate-800
          transition
        "
      >
        <Menu size={24} className="text-slate-200" />
      </button>

      {/* Brand */}
      <Link
        to="/"
        className="
          text-2xl font-bold
          text-indigo-400
          tracking-wide
        "
      >
        Learnify
      </Link>

      <div className="flex-1" />

      {/* Right Section */}
      <div className="flex items-center gap-6">
        <Link
          to="/domains"
          className="hover:text-indigo-300 transition-colors"
        >
          Domains
        </Link>

        {!user ? (
          <>
            <Link className="hover:text-indigo-300" to="/login">
              Login
            </Link>
            <Link className="hover:text-indigo-300" to="/register">
              Register
            </Link>
          </>
        ) : (
          <div ref={menuRef} className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="rounded-full border border-indigo-500"
            >
              <img
                src={`https://ui-avatars.com/api/?name=${user.firstName}&background=6366f1&color=fff`}
                className="w-10 h-10 rounded-full"
              />
            </button>

            {/* Dropdown */}
            <div
              className={`
                absolute right-0 mt-3 w-48
                bg-slate-900/95 backdrop-blur-md
                border border-slate-800
                rounded-xl shadow-xl
                overflow-hidden
                transition-all duration-200
                ${open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}
              `}
            >
              <Link
                to="/dashboard"
                onClick={() => setOpen(false)}
                className="block px-4 py-2 hover:bg-slate-800"
              >
                Dashboard
              </Link>

              <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="block px-4 py-2 hover:bg-slate-800"
              >
                Profile
              </Link>

              <Link
                to="/settings"
                onClick={() => setOpen(false)}
                className="block px-4 py-2 hover:bg-slate-800"
              >
                Settings
              </Link>

              <button
                onClick={logout}
                className="block w-full text-left px-4 py-2 text-red-400 hover:bg-slate-800"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
