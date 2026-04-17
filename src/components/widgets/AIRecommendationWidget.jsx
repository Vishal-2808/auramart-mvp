import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCw } from "lucide-react";
import { getRandomItem, formatCurrency } from "../../utils/helpers";
import Button from "../ui/Button";
import { useCart } from "../../context/CartContext";

export default function AIRecommendationWidget({ products }) {
  const [recommendedItem, setRecommendedItem] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { addToCart } = useCart();

  const getSmartRecommendation = () => {
    if (products.length === 0) return null;
    
    // Pick a random category
    const categories = [...new Set(products.map(p => p.category))];
    const targetCategory = getRandomItem(categories);
    
    // Filter products in that category
    const categoryProducts = products.filter(p => p.category === targetCategory);
    
    // Find the one with highest sentimentScore
    const bestProduct = categoryProducts.reduce((prev, current) => 
      (prev.sentimentScore > current.sentimentScore) ? prev : current
    , categoryProducts[0]);

    return bestProduct;
  };

  useEffect(() => {
    if (products.length > 0 && !recommendedItem) {
      setRecommendedItem(getSmartRecommendation());
    }
  }, [products, recommendedItem]);

  const handleRefresh = () => {
    if (products.length === 0) return;
    setIsRefreshing(true);
    setTimeout(() => {
      let newItem;
      // Ensure it picks a different one if possible
      do {
        newItem = getSmartRecommendation();
      } while (products.length > 1 && newItem.id === recommendedItem?.id);
      
      setRecommendedItem(newItem);
      setIsRefreshing(false);
    }, 600);
  };

  const handleAddToCart = () => {
    if (recommendedItem) {
      addToCart(recommendedItem);
    }
  };

  if (!recommendedItem) return null;

  return (
    <div className="flex flex-col rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-emerald-500/40 hover:border-emerald-500/60 overflow-hidden shadow-2xl relative transition-all duration-300 ease-in-out hover:-translate-y-1 hover:scale-[1.02]">
      {/* Decorative background glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-white/5 bg-white/5 backdrop-blur-md relative z-10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-400" />
          <h2 className="font-semibold text-white tracking-tight">Smart Pick for You</h2>
        </div>
        <button 
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="p-2 rounded-full text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin text-emerald-400" : ""}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 relative z-10 min-h-[300px] flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={recommendedItem.id}
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -15 }}
            transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
            className="flex flex-col flex-1"
          >
            <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 bg-slate-900 relative border border-white/5">
              <img 
                src={recommendedItem.image} 
                alt={recommendedItem.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                <span className="inline-block px-2 py-1 rounded bg-emerald-500/20 backdrop-blur-md text-emerald-300 text-xs font-medium border border-emerald-500/20 shadow-sm">
                  {recommendedItem.reason || "Recommended"}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/50 bg-slate-900/50 px-1.5 py-0.5 rounded">
                  Score: {recommendedItem.sentimentScore}/5
                </span>
              </div>
            </div>

            <h3 className="font-semibold text-white mb-1 line-clamp-2">{recommendedItem.name}</h3>
            <div className="flex items-center justify-between mt-auto pt-2">
              <span className="text-xl font-bold text-emerald-400">{formatCurrency(recommendedItem.price)}</span>
              <Button variant="primary" onClick={handleAddToCart} className="py-1.5 px-4 text-xs h-auto">
                Add
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
