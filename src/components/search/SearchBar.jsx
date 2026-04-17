import React from "react";
import { Search } from "lucide-react";

export default function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="relative max-w-2xl w-full group">
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
        <Search className="w-5 h-5 text-slate-400 group-focus-within:text-emerald-400 transition-colors" />
      </div>
      <input
        type="text"
        className="bg-white/5 border border-white/10 text-white text-sm rounded-2xl block w-full pl-11 p-3.5 backdrop-blur-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-slate-400 outline-none shadow-sm"
        placeholder="Search for premium products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}
