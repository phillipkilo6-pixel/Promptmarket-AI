import React, { useState } from "react";
import { motion } from "framer-motion";
import { signup } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { setToken } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await signup(email, password);
    setLoading(false);
    if (res.success) {
      setToken(res.token);
      nav("/dashboard");
    } else {
      setMsg(res.error || "Signup failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <motion.div className="card p-8 rounded-2xl w-[400px]" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <h2 className="text-2xl font-bold mb-4">Create account</h2>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="p-3 rounded-lg bg-transparent border border-white/10" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="p-3 rounded-lg bg-transparent border border-white/10" />
          <button disabled={loading} className="mt-2 px-4 py-3 rounded-lg gradient-btn text-black font-semibold">{loading ? "Creating..." : "Create account"}</button>
        </form>
        {msg && <p className="mt-3 text-sm text-yellow-200">{msg}</p>}
      </motion.div>
    </div>
  );
}
