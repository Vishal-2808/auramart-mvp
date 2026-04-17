import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Button from "./Button";

export default function AuthModal({ isOpen, onClose, type }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate auth action
    console.log(`${type} submitted with`, email, password);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-md bg-slate-800 rounded-3xl p-6 shadow-2xl border border-white/10"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">
                {type === "login" ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-slate-400 text-sm">
                {type === "login" 
                  ? "Enter your credentials to access your account." 
                  : "Sign up to start shopping premium items."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5" htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white text-sm rounded-xl block p-3.5 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-slate-500 outline-none"
                  placeholder="name@example.com"
                />
              </div>
              
              <div className="mb-2">
                <label className="block text-sm font-medium text-slate-300 mb-1.5" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white text-sm rounded-xl block p-3.5 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-slate-500 outline-none"
                  placeholder="••••••••"
                />
              </div>

              <Button type="submit" className="w-full py-3.5 text-base font-semibold">
                {type === "login" ? "Log In" : "Sign Up"}
              </Button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
