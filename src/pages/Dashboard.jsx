import { useState, useEffect, useCallback } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import Sidebar from "../components/Sidebar.jsx";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");
const fetchTasks = useCallback(async () => {
  const res = await fetch("http://localhost:3000/api/tasks", {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  setTasks(data);
}, [token]);

useEffect(() => {
  fetchTasks();
}, [fetchTasks]);


  const addTask = async () => {
    if (!title.trim()) return;

    const res = await fetch("http://localhost:3000/api/tasks", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });

    const newTask = await res.json();
    setTasks([newTask, ...tasks]);
    setTitle("");
  };

  const toggleTask = async (id) => {
    const task = tasks.find((t) => t._id === id);

    if (!task.completed) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
      });
    }

    await fetch(`http://localhost:3000/api/tasks/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`http://localhost:3000/api/tasks/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    setTasks(tasks.filter((t) => t._id !== id));
  };

  return (
    <div className="flex">
      
      {/* ✅ Sidebar */}
      <Sidebar />

      {/* ✅ Main Dashboard Content */}
      <div className="flex-1 ml-64 min-h-screen bg-gradient-to-br from-purple-400 to-blue-600 p-10 text-white">

        <Motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-8"
        >
          Your Tasks ✨
        </Motion.h1>

        <Motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="glass-card p-4 flex gap-3 mb-6"
        >
          <input
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 bg-transparent outline-none text-white placeholder-white/70"
          />

          <Motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={addTask}
            className="px-5 py-2 rounded-lg bg-white/40 hover:bg-white/60 transition font-medium text-white"
          >
            Add
          </Motion.button>
        </Motion.div>

        <div className="space-y-3">
          <AnimatePresence>
            {tasks.length === 0 && (
              <Motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/90">
                No tasks yet. Add some! ✍️
              </Motion.p>
            )}

            {tasks.map((task) => (
              <Motion.div
                key={task._id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.25 }}
                className={`glass-card p-4 flex items-center justify-between cursor-pointer ${
                  task.completed ? "opacity-60 line-through" : ""
                }`}
              >
                <div onClick={() => toggleTask(task._id)} className="flex items-center gap-3">
                  <Motion.div
                    animate={{ scale: task.completed ? 1.3 : 1 }}
                    className={`w-5 h-5 rounded-md border-2 transition-all ${
                      task.completed ? "bg-green-400 border-green-400" : "border-white/80"
                    }`}
                  />
                  {task.title}
                </div>

                <Motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.85 }}
                  onClick={() => deleteTask(task._id)}
                  className="text-red-300 hover:text-red-500 transition text-lg"
                >
                  ✖
                </Motion.button>
              </Motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
