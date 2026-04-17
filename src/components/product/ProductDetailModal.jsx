import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, ShoppingCart, Zap } from "lucide-react";
import Button from "../ui/Button";
import { formatCurrency } from "../../utils/helpers";
import { useCart } from "../../context/CartContext";

export default function ProductDetailModal({ isOpen, product, onClose, onBuyNow }) {
  const { addToCart } = useCart();

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleBuyNow = () => {
    onBuyNow(product);
  };

  // Render mock stars based on rating
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(product.rating);
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star 
          key={i} 
          className={`w-5 h-5 ${i < fullStars ? "text-amber-400 fill-amber-400" : "text-slate-600"}`} 
        />
      );
    }
    return stars;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/90 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-5xl bg-slate-900 border border-white/10 shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 text-slate-300 hover:text-white hover:bg-white/10 transition-colors backdrop-blur-md"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Image Section */}
            <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-slate-800">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent md:hidden" />
            </div>

            {/* Right Content Section */}
            <div className="w-full md:w-1/2 p-6 sm:p-10 flex flex-col bg-slate-900">
              <div className="flex-1">
                <div className="mb-2">
                  <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 rounded-full border border-emerald-400/20">
                    {product.category}
                  </span>
                </div>
                
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight leading-tight">
                  {product.name}
                </h2>
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-1">
                    {renderStars()}
                  </div>
                  <span className="text-slate-400 text-sm font-medium">
                    {product.rating} Rating
                  </span>
                </div>

                <div className="mb-8">
                  <p className="text-4xl font-bold text-emerald-400 tracking-tight">
                    {formatCurrency(product.price)}
                  </p>
                  <p className="text-sm text-slate-500 mt-1">Inclusive of all taxes</p>
                </div>

                <div className="prose prose-invert max-w-none">
                  <p className="text-slate-300 leading-relaxed text-lg">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 pt-6 border-t border-white/10">
                <Button 
                  variant="secondary" 
                  onClick={handleAddToCart}
                  className="flex-1 py-4 text-base font-semibold"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button 
                  variant="primary"
                  onClick={handleBuyNow}
                  className="flex-1 py-4 text-base font-bold shadow-emerald-500/20"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Buy Now
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
