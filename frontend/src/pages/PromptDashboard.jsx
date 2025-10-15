import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { fetchPrompts, createPrompt, deletePrompt } from "../api/prompts";
import { useAuth } from "../context/AuthContext";

export default function PromptDashboard() {
  const { token } = useAuth();
  const [list, setList] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrompts().then(data => { setList(data || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const add = async (e) => {
    e.preventDefault();
    if (!title) return;
    try {
      const created = await createPrompt({ title, description }, token);
      setList(prev => [created, ...prev]);
      setTitle(""); setDescription("");
    } catch (err) { console.error(err) }
  };

  const remove = async (id) => {
    try {
      await deletePrompt(id, token);
      setList(prev => prev.filter(p => p._id !== id));
    } catch (err) { console.error(err) }
  };

  return (
    <div>
      <motion.h1 className="text-3xl font-bold mb-6">Prompt Dashboard</motion.h1>

      <form onSubmit={add} className="flex flex-col gap-3 mb-6">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Prompt title" className="p-3 rounded-lg bg-transparent border border-white/10" />
        <textarea value={description} onChange={e => setDescription(e.target.value)} rows="3" placeholder="Prompt description" className="p-3 rounded-lg bg-transparent border border-white/10" />
        <button className="w-max px-4 py-2 rounded-lg gradient-btn text-black font-semibold">Add prompt</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <div className="grid md:grid-cols-3 gap-4">
          {list.length ? list.map(p => (
            <div key={p._id} className="card p-4 rounded-xl relative">
              <h3 className="font-semibold mb-2 text-yellow-200">{p.title}</h3>
              <p className="text-white/80">{p.description}</p>
              <button onClick={() => remove(p._id)} className="absolute top-3 right-3 text-white/70">✖</button>
            </div>
          )) : <p>No prompts yet.</p>}
        </div>
      )}
    </div>
  );
}

