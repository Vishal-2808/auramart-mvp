import React from "react";
import Header from "./Header";

export default function MainLayout({ children, sidebar, onOpenAuth, onOpenAdmin, onOpenCart, onResetFilters }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100 font-sans antialiased selection:bg-emerald-500/30">
      <Header onOpenAuth={onOpenAuth} onOpenCart={onOpenCart} onResetFilters={onResetFilters} />
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-8">
        <div className="flex-1 flex flex-col min-w-0">
          {children}
        </div>
        <aside className="w-full lg:w-80 shrink-0 lg:sticky lg:top-24 h-max order-first lg:order-last mb-8 lg:mb-0">
          {sidebar}
        </aside>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <p className="text-slate-500 text-sm">© 2026 AuraMart. All rights reserved.</p>
          <button 
            onClick={onOpenAdmin}
            className="text-slate-700 hover:text-slate-400 text-xs transition-colors focus:outline-none"
            aria-label="Admin Dashboard"
          >
            Admin
          </button>
        </div>
      </footer>
    </div>
  );
}
