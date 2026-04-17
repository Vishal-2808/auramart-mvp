import React, { useState } from "react";
import { ChevronDown, ArrowDownAz, ArrowUpAz, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SortDropdown({ sortOrder, setSortOrder }) {
  const [isOpen, setIsOpen] = useState(false);

  const options = [
    { id: "popularity", label: "Popularity", icon: <TrendingUp className="w-4 h-4" /> },
    { id: "lowToHigh", label: "Price: Low to High", icon: <ArrowDownAz className="w-4 h-4" /> },
    { id: "highToLow", label: "Price: High to Low", icon: <ArrowUpAz className="w-4 h-4" /> }
  ];

  const currentOption = options.find(o => o.id === sortOrder) || options[0];

  const handleSelect = (id) => {
    setSortOrder(id);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors text-sm font-medium text-white focus:outline-none"
      >
        <span className="text-slate-400 mr-1">Sort by:</span>
        {currentOption.label}
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 mt-2 w-56 bg-slate-800 border border-white/10 rounded-xl shadow-2xl z-20 py-2 overflow-hidden"
            >
              {options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                    sortOrder === option.id 
                      ? "bg-emerald-500/10 text-emerald-400 font-medium" 
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {option.icon}
                  {option.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
