import React, { useState, useEffect, useMemo, useCallback } from 'react';
import MainLayout from './components/layout/MainLayout';
import SearchBar from './components/search/SearchBar';
import CategoryPills from './components/search/CategoryPills';
import SortDropdown from './components/search/SortDropdown';
import ProductGrid from './components/product/ProductGrid';
import AIRecommendationWidget from './components/widgets/AIRecommendationWidget';
import AuthModal from './components/ui/AuthModal';
import AdminPanel from './components/admin/AdminPanel';
import CartSidebar from './components/cart/CartSidebar';
import CheckoutModal from './components/cart/CheckoutModal';
import BuyNowModal from './components/checkout/BuyNowModal';
import ProductDetailModal from './components/product/ProductDetailModal';
import { CartProvider, useCart } from './context/CartContext';
import { mockProducts } from './data/mock_db';
import { AnimatePresence, motion } from 'framer-motion';

function AppContent() {
  // Search & Filter & Sort State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("popularity");
  const [isLoading, setIsLoading] = useState(true);
  
  // Modal states
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authType, setAuthType] = useState("login");
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  
  // Cart & Checkout states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Product Detail & Buy Now states
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [buyNowProduct, setBuyNowProduct] = useState(null);
  
  const { clearCart } = useCart();

  const categories = useMemo(() => {
    const cats = new Set(mockProducts.map(p => p.category));
    return ["All", ...Array.from(cats)];
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Filter and Sort logic
  const filteredProducts = useMemo(() => {
    let filtered = mockProducts.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    switch (sortOrder) {
      case "lowToHigh":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "highToLow":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "popularity":
      default:
        // Sort by sentiment score and rating
        filtered.sort((a, b) => (b.sentimentScore * b.rating) - (a.sentimentScore * a.rating));
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, sortOrder]);

  const handleOpenAuth = (type) => {
    setAuthType(type);
    setIsAuthOpen(true);
  };

  const handleCartCheckout = () => {
    setIsCartOpen(false);
    clearCart();
    setTimeout(() => {
      setIsCheckoutOpen(true);
    }, 300);
  };

  const handleBuyNowCheckoutSuccess = () => {
    setBuyNowProduct(null);
    setTimeout(() => {
      setIsCheckoutOpen(true);
    }, 300);
  };

  const handleBuyNow = (product) => {
    setSelectedProduct(null); // Close detail modal if open
    setBuyNowProduct(product);
  };

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortOrder("popularity");
    setIsAdminOpen(false);
  }, []);

  return (
    <>
      <MainLayout
        onOpenAuth={handleOpenAuth}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onResetFilters={handleResetFilters}
        sidebar={!isAdminOpen ? <AIRecommendationWidget products={mockProducts} /> : null}
      >
        <AnimatePresence mode="wait">
          {isAdminOpen ? (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <AdminPanel onClose={() => setIsAdminOpen(false)} />
            </motion.div>
          ) : (
            <motion.div
              key="store"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-8 space-y-6">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 tracking-tight">Discover Premium Picks</h1>
                  <p className="text-slate-400">Curated specifically for your lifestyle.</p>
                </div>
                
                <div className="flex flex-col gap-4">
                  <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <CategoryPills 
                      categories={categories} 
                      selectedCategory={selectedCategory} 
                      onSelect={setSelectedCategory} 
                    />
                    <SortDropdown sortOrder={sortOrder} setSortOrder={setSortOrder} />
                  </div>
                </div>
              </div>

              <div className="pb-12">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-white">
                    {selectedCategory === "All" ? "All Products" : `${selectedCategory}`}
                  </h2>
                  {!isLoading && (
                    <span className="text-sm text-slate-400">
                      {filteredProducts.length} {filteredProducts.length === 1 ? 'Result' : 'Results'}
                    </span>
                  )}
                </div>
                <ProductGrid 
                  products={filteredProducts} 
                  isLoading={isLoading} 
                  onViewDetails={setSelectedProduct}
                  onBuyNow={handleBuyNow}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </MainLayout>
      
      {/* Modals */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        type={authType} 
      />

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCartCheckout}
      />

      <ProductDetailModal
        isOpen={!!selectedProduct}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onBuyNow={handleBuyNow}
      />

      <BuyNowModal
        isOpen={!!buyNowProduct}
        product={buyNowProduct}
        onClose={() => setBuyNowProduct(null)}
        onSuccess={handleBuyNowCheckoutSuccess}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
