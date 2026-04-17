import React from "react";
import { AlertTriangle } from "lucide-react";
import { mockProducts } from "../../data/mock_db";
import { formatCurrency } from "../../utils/helpers";

export default function AdminPanel({ onClose }) {
  // Take first 10 for admin overview
  const adminProducts = mockProducts.slice(0, 10);

  return (
    <div className="bg-slate-800 rounded-3xl p-6 border border-white/10 shadow-2xl max-w-4xl mx-auto my-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Admin Dashboard</h2>
          <p className="text-slate-400 text-sm">Inventory Management Overview</p>
        </div>
        <button 
          onClick={onClose}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-white transition-colors"
        >
          Exit Admin
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 text-sm">
              <th className="pb-3 font-medium">Product</th>
              <th className="pb-3 font-medium">Category</th>
              <th className="pb-3 font-medium">Price</th>
              <th className="pb-3 font-medium">Stock</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {adminProducts.map((product) => {
              const isLowStock = product.stockLevel < product.restockThreshold;
              return (
                <tr key={product.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover bg-slate-900" />
                      <span className="font-medium text-white line-clamp-1">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-slate-300 text-sm">{product.category}</td>
                  <td className="py-4 text-emerald-400 font-medium">{formatCurrency(product.price)}</td>
                  <td className="py-4 text-white font-medium">{product.stockLevel}</td>
                  <td className="py-4">
                    {isLowStock ? (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-medium">
                        <AlertTriangle className="w-3 h-3" />
                        Low Stock
                      </div>
                    ) : (
                      <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-medium">
                        Healthy
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
