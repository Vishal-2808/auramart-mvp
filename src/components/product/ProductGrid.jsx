import React from "react";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, isLoading, onViewDetails, onBuyNow }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-[400px] rounded-2xl bg-white/5 animate-pulse border border-white/5" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/5">
        <h3 className="text-xl font-medium text-white mb-2">No products found</h3>
        <p className="text-slate-400">Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onViewDetails={onViewDetails}
          onBuyNow={onBuyNow}
        />
      ))}
    </div>
  );
}
