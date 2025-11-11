import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/api/auth/register", {
        name,
        email,
        password,
      });
      navigate("/login");
    } catch  {
      setError("User already exists");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-blue-600 p-6">
      <div className="backdrop-blur-lg bg-white/20 shadow-2xl rounded-2xl p-10 w-full max-w-md border border-white/30">
        <h2 className="text-3xl font-bold text-white text-center mb-8">
          Create Your Account ✨
        </h2>

        {error && <p className="text-red-300 text-center mb-3">{error}</p>}

        <form onSubmit={handleRegister} className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-white/30 border border-white/40 rounded-xl px-4 py-3 text-white placeholder-white/80 focus:ring-2 focus:ring-white/70"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full bg-white/30 border border-white/40 rounded-xl px-4 py-3 text-white placeholder-white/80 focus:ring-2 focus:ring-white/70"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-white/30 border border-white/40 rounded-xl px-4 py-3 text-white placeholder-white/80 focus:ring-2 focus:ring-white/70"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-white/40 text-white font-bold py-3 rounded-xl hover:bg-white/60 transition"
          >
            Register
          </button>
        </form>

        <p className="text-center text-white mt-6">
          Already have an account?{" "}
          <span
            className="underline cursor-pointer hover:text-white/80"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
