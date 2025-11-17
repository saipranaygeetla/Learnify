// src/App.jsx
import { Outlet, useLocation } from "react-router-dom";
import Layout from "./components/Layout";

export default function App() {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const publicPages = ["/", "/login", "/register", "/thankyou"];
  const isPublic = publicPages.includes(location.pathname);

  // ---------- PUBLIC LAYOUT ----------
  if (!user && isPublic) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200">

        {/* Public Navbar */}
        <nav className="fixed top-0 left-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
            <a className="text-2xl font-bold text-blue-400" href="/">
              Learnify
            </a>

            <div className="flex items-center gap-8 text-slate-300">
              <a href="/" className="hover:text-blue-400 transition">Home</a>
              <a href="/login" className="hover:text-blue-400 transition">Login</a>
              <a href="/register" className="hover:text-blue-400 transition">Register</a>
            </div>
          </div>
        </nav>

        {/* Public Content */}
        <main className="pt-24 flex-1">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-slate-900 py-5 text-slate-500 text-center border-t border-slate-800">
          © {new Date().getFullYear()} Learnify — Learn. Build. Grow.
        </footer>
      </div>
    );
  }

  // ---------- PRIVATE LAYOUT (Dashboard) ----------
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}
