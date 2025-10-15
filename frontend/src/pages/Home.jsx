import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <motion.div
        className="card p-10 rounded-3xl max-w-3xl text-center"
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent"
          style={{ backgroundImage: "linear-gradient(90deg,#ffd166,#ff6fb5,#7c3aed)" }}>
          PromptMarket AI
        </h1>
        <p className="text-white/90 mb-6">
          Discover, buy, sell and test high-performing AI prompts. Monetize your best prompts or buy ready-to-run prompt packages.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/signup" className="px-6 py-3 rounded-xl gradient-btn text-black font-bold">Get Started</Link>
          <Link to="/login" className="px-6 py-3 rounded-xl border border-white/10 text-white">Log in</Link>
        </div>
      </motion.div>
    </div>
  );
}
