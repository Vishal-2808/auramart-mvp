import React from "react";
import { cn } from "../../utils/helpers";

export default function Button({ children, className, variant = "primary", ...props }) {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 active:scale-95";
  
  const variants = {
    primary: "bg-emerald-500 text-slate-900 hover:bg-emerald-400 focus:ring-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]",
    secondary: "bg-white/10 text-white hover:bg-white/20 focus:ring-white/50 border border-white/5",
    outline: "bg-transparent text-emerald-400 border border-emerald-500/50 hover:bg-emerald-500/10 focus:ring-emerald-500",
  };

  return (
    <button className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
