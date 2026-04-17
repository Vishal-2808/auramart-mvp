import React from "react";
import { ShoppingCart, Star, Zap, Flame, Clock } from "lucide-react";
import Button from "../ui/Button";
import { formatCurrency } from "../../utils/helpers";
import { useCart } from "../../context/CartContext";

export default function ProductCard({ product, onViewDetails, onBuyNow }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    onBuyNow(product);
  };

  // Determine intelligence badge
  const renderBadge = () => {
    if (product.sentimentScore === 5) {
      return (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-amber-500/90 text-amber-50 text-xs font-bold px-2.5 py-1 rounded-full shadow-lg backdrop-blur-sm border border-amber-400/50">
          <Star className="w-3 h-3 fill-amber-50" />
          Best Seller
        </div>
      );
    }
    if (product.stockLevel < product.restockThreshold) {
      return (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-rose-500/90 text-rose-50 text-xs font-bold px-2.5 py-1 rounded-full shadow-lg backdrop-blur-sm border border-rose-400/50">
          <Clock className="w-3 h-3" />
          Limited Stock
        </div>
      );
    }
    if (product.isTrending) {
      return (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-purple-500/90 text-purple-50 text-xs font-bold px-2.5 py-1 rounded-full shadow-lg backdrop-blur-sm border border-purple-400/50">
          <Flame className="w-3 h-3 fill-purple-50" />
          Trending
        </div>
      );
    }
    return null;
  };

  return (
    <div 
      onClick={() => onViewDetails(product)}
      className="group relative flex flex-col rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:scale-[1.02] hover:bg-white/10 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.3)] h-[400px] cursor-pointer"
    >
      {/* Image container */}
      <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4 bg-slate-800 shrink-0">
        {renderBadge()}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400/80">
            {product.category}
          </span>
          <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            {product.rating}
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 leading-tight group-hover:text-emerald-400 transition-colors">
          {product.name}
        </h3>
        
        <div className="mt-auto mb-4">
          <span className="text-xl font-bold text-white tracking-tight">
            {formatCurrency(product.price)}
          </span>
        </div>

        {/* Buttons: Side by Side */}
        <div className="flex gap-2 mt-auto pt-2 border-t border-white/5">
          <Button 
            variant="secondary" 
            onClick={handleAddToCart}
            className="flex-1 py-2.5 text-xs sm:text-sm font-semibold"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
          </Button>
          <Button 
            variant="primary"
            onClick={handleBuyNow}
            className="flex-1 py-2.5 text-xs sm:text-sm font-bold shadow-emerald-500/20"
          >
            <Zap className="w-4 h-4 fill-slate-900" />
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  );
}
