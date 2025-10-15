import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { token } = useAuth();
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/prompts`);
        setPrompts(res.data);
      } catch (err) {
        console.error(err);
      } finally { setLoading(false); }
    };
    fetch();
  }, []);

  return (
    <div>
      <motion.h1 className="text-3xl font-bold mb-6">Dashboard</motion.h1>
      {loading ? <p>Loading...</p> : (
        <div className="grid md:grid-cols-3 gap-4">
          {prompts.length ? prompts.map(p => (
            <div key={p._id} className="card p-4 rounded-xl">
              <h3 className="font-semibold text-yellow-200">{p.title}</h3>
              <p className="text-white/80 mt-2">{p.description}</p>
            </div>
          )) : <p>No prompts yet.</p>}
        </div>
      )}
    </div>
  );
}
