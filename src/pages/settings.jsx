import { motion as Motion } from "framer-motion";
import Sidebar from "../components/Sidebar.jsx";

export default function Settings() {
  return (
    <div className="min-h-screen pl-64 p-10 text-white">
      <h1 className="text-4xl font-bold mb-6">Settings ⚙️</h1>

      <div className="glass-card p-8 max-w-2xl">
        <h2 className="text-2xl font-semibold mb-4">User Preferences</h2>

        <p className="text-white/80 mb-4">
          Theme, auto-refresh, and other features can now be controlled directly from the sidebar on the left.
        </p>

        <p className="text-white/60 mt-6">
          More settings coming soon 🚀
        </p>
      </div>
    </div>
  );
}
