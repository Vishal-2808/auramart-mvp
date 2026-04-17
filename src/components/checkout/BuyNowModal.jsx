import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, CreditCard } from "lucide-react";
import Button from "../ui/Button";
import { formatCurrency } from "../../utils/helpers";

export default function BuyNowModal({ isOpen, product, onClose, onSuccess }) {
  const [quantity, setQuantity] = useState(1);
  const [formData, setFormData] = useState({ name: "", phone: "", address: "" });
  const shippingFee = 50;

  if (!product) return null;

  const total = (product.price * quantity) + shippingFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.address) {
      onSuccess();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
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
            className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-white/10 shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left: Product & Summary */}
            <div className="w-full md:w-1/2 p-6 md:p-8 bg-slate-800/50 flex flex-col overflow-y-auto">
              <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>
              
              <div className="flex gap-4 mb-8">
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-800 shrink-0 border border-white/5">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="font-semibold text-white">{product.name}</h3>
                  <p className="text-emerald-400 font-medium mt-1">{formatCurrency(product.price)}</p>
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-slate-400 mb-3">Quantity</label>
                <div className="flex items-center gap-4">
                  <button 
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors border border-white/10"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-xl font-semibold text-white w-8 text-center">{quantity}</span>
                  <button 
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors border border-white/10"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mt-auto space-y-4 pt-6 border-t border-white/10">
                <div className="flex justify-between text-slate-400">
                  <span>Item Total</span>
                  <span className="text-white">{formatCurrency(product.price * quantity)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Shipping</span>
                  <span className="text-white">{formatCurrency(shippingFee)}</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-white/5">
                  <span className="text-lg font-medium text-white">Grand Total</span>
                  <span className="text-2xl font-bold text-emerald-400">{formatCurrency(total)}</span>
                </div>
              </div>
            </div>

            {/* Right: Address Form */}
            <div className="w-full md:w-1/2 p-6 md:p-8 bg-slate-900 flex flex-col overflow-y-auto">
              <h2 className="text-2xl font-bold text-white mb-6">Delivery Details</h2>
              
              <form onSubmit={handleSubmit} className="flex flex-col flex-1 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                  <input 
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-slate-500 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Phone Number</label>
                  <input 
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-slate-500 transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Delivery Address</label>
                  <textarea 
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-slate-500 transition-all resize-none"
                    placeholder="Enter full shipping address..."
                  />
                </div>

                <div className="mt-auto pt-6">
                  <Button type="submit" className="w-full py-4 text-base font-bold flex items-center justify-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Place Order - {formatCurrency(total)}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
