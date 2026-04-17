import React from "react";
import { Store, ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { motion } from "framer-motion";

export default function Header({ onOpenAuth, onOpenCart, onResetFilters }) {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-slate-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={onResetFilters}
          role="button"
          tabIndex={0}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] group-hover:scale-105 transition-transform">
            <Store className="h-6 w-6 text-slate-900" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white hidden sm:block group-hover:text-emerald-400 transition-colors">
            Aura<span className="text-emerald-500">Mart</span>
          </span>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Cart Icon */}
          <button 
            onClick={onOpenCart}
            className="relative p-2 text-slate-300 hover:text-emerald-400 transition-colors focus:outline-none"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <motion.div
                key={cartCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -top-1 -right-1 bg-emerald-500 text-slate-900 text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-slate-900"
              >
                {cartCount}
              </motion.div>
            )}
          </button>

          <div className="w-px h-6 bg-white/10 hidden sm:block"></div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onOpenAuth("login")}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors focus:outline-none"
            >
              Log In
            </button>
            <button 
              onClick={() => onOpenAuth("signup")}
              className="text-sm font-medium bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors border border-white/5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
