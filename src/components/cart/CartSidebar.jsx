import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/helpers";
import Button from "../ui/Button";

export default function CartSidebar({ isOpen, onClose, onCheckout }) {
  const { cartItems, updateQuantity, subtotal, grandTotal } = useCart();

  // Prevent background scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-slate-900/80 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-y-0 right-0 z-[70] w-full sm:max-w-md bg-slate-900 border-l border-white/10 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5 bg-slate-900/50 backdrop-blur-md shrink-0">
              <div className="flex items-center gap-2 text-white">
                <ShoppingBag className="w-5 h-5 text-emerald-400" />
                <h2 className="text-xl font-bold tracking-tight">Your Cart</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Items List */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-white">Your cart is empty</p>
                    <p className="text-slate-400 text-sm mt-1">Looks like you haven't added anything yet.</p>
                  </div>
                  <Button variant="secondary" onClick={onClose} className="mt-4">
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <AnimatePresence>
                    {cartItems.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex gap-4 p-4 rounded-2xl bg-slate-800 border border-white/5 shadow-sm group hover:border-white/10 transition-colors"
                      >
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-900 shrink-0">
                          <img 
                            src={item.product.image} 
                            alt={item.product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        
                        <div className="flex flex-col flex-1 justify-between">
                          <div>
                            <h3 className="font-semibold text-white text-sm line-clamp-2 leading-tight">
                              {item.product.name}
                            </h3>
                            <p className="text-emerald-400 font-medium text-sm mt-1">
                              {formatCurrency(item.product.price)}
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-3 mt-2">
                            <button 
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors border border-white/5"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-white text-sm font-medium w-4 text-center">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors border border-white/5"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Sticky Footer - Pricing & Checkout */}
            {cartItems.length > 0 && (
              <div className="shrink-0 p-6 sm:p-8 bg-slate-900/95 backdrop-blur-xl border-t border-white/10 shadow-[0_-20px_40px_rgba(0,0,0,0.4)]">
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>Subtotal</span>
                    <span className="text-white font-medium">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>Shipping Fee</span>
                    <span className="text-white font-medium">{formatCurrency(800)}</span>
                  </div>
                  <div className="h-px bg-white/10 my-3"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium text-white tracking-wide">Grand Total</span>
                    <span className="text-2xl font-bold text-emerald-400 tracking-tight">{formatCurrency(grandTotal)}</span>
                  </div>
                </div>
                
                <Button 
                  className="w-full py-4 text-base font-bold shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
                  onClick={onCheckout}
                >
                  Proceed to Checkout
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
