import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }) {
  const { token, setToken } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="w-full py-4">
        <div className="container mx-auto flex items-center justify-between px-4">
          <Link to="/" className="text-xl font-bold text-white">PromptMarket AI</Link>
          <nav className="flex gap-4 items-center">
            <Link to="/prompts" className="text-white/90">Prompts</Link>
            <Link to="/dashboard" className="text-white/90">Dashboard</Link>
            {!token ? (
              <>
                <Link to="/login" className="text-white/90">Login</Link>
                <Link to="/signup" className="text-white/90">Sign up</Link>
              </>
            ) : (
              <button
                onClick={() => setToken(null)}
                className="text-white/90"
              >
                Logout
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
      </main>

      <footer className="py-6 text-center text-white/80">
        © {new Date().getFullYear()} PromptMarket AI
      </footer>
    </div>
  );
}
