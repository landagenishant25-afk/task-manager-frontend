import { useState, useEffect } from "react";

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-purple-400 to-blue-600 text-white">
      <button
        onClick={() => setDark(!dark)}
        className="px-4 py-2 bg-black/30 backdrop-blur-lg rounded-xl border border-white/40 hover:bg-black/50 transition"
      >
        {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </div>
  );
}
