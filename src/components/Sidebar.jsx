import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Sidebar({ autoRefresh, setAutoRefresh }) {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(localStorage.getItem("darkMode") === "true");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="h-screen w-64 glass-sidebar flex flex-col justify-between p-6 text-white fixed left-0 top-0">

      <div>
        <h1 className="text-2xl font-bold mb-10">Task Manager</h1>

        <nav className="space-y-3">
          <NavLink to="/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}>
            🏠 Dashboard
          </NavLink>

          <NavLink to="/completed" className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}>
            ✅ Completed Tasks
          </NavLink>

          <NavLink to="/settings" className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}>
            ⚙️ Settings
          </NavLink>
        </nav>
      </div>

      <div className="space-y-3">

        {/* DARK MODE TOGGLE */}
        <label className="flex items-center justify-between cursor-pointer">
          Dark Mode
          <input
            type="checkbox"
            className="toggle-checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
        </label>

        {/* AUTO REFRESH TOGGLE */}
        <label className="flex items-center justify-between cursor-pointer">
          Auto-Refresh
          <input
            type="checkbox"
            className="toggle-checkbox"
            checked={autoRefresh}
            onChange={() => setAutoRefresh(!autoRefresh)}
          />
        </label>

        <button onClick={logout} className="mt-6 w-full bg-red-400 px-4 py-2 rounded-lg hover:bg-red-500">
          Logout
        </button>
      </div>

    </div>
  );
}
