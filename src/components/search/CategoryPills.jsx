import React from "react";
import { cn } from "../../utils/helpers";

export default function CategoryPills({ categories, selectedCategory, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide py-2 w-full">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={cn(
            "px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 border",
            selectedCategory === category
              ? "bg-emerald-500 text-slate-900 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
              : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:border-white/20"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
