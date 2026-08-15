import React, { useState, useMemo } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductCard } from './components/ProductCard';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { ReviewModal } from './components/ReviewModal';
import { VendorDashboard } from './components/VendorDashboard';
import { AdminPanel } from './components/AdminPanel';
import { UserProfileModal } from './components/UserProfileModal';
import { VendorRegistrationModal } from './components/VendorRegistrationModal';
import { AuthModal } from './components/AuthModal';
import { MongoSchemaModal } from './components/MongoSchemaModal';
import {
  Sparkles,
  MapPin,
  SlidersHorizontal,
  CheckCircle2,
  ShieldCheck,
  Truck,
  RotateCcw,
  Store,
  ChevronRight,
  TrendingUp,
  Tag,
  Search,
} from 'lucide-react';
import { BANGLADESH_DIVISIONS } from './data/bangladeshGeo';

const MarketplaceContent: React.FC = () => {
  const {
    products,
    categories,
    selectedCategory,
    setSelectedCategory,
    selectedDivision,
    setSelectedDivision,
    searchQuery,
    setSearchQuery,
    vendors,
    setActiveModal,
  } = useStore();

  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.titleBn && p.titleBn.includes(q)) ||
          p.vendorName.toLowerCase().includes(q) ||
          p.vendorDistrict.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Division filter
    if (selectedDivision !== 'all') {
      // Find vendors in this division
      const vendorsInDivision = vendors
        .filter((v) => v.division.toLowerCase() === selectedDivision.toLowerCase())
        .map((v) => v.storeName);
      
      result = result.filter(
        (p) =>
          vendorsInDivision.includes(p.vendorName) ||
          p.vendorDistrict.toLowerCase().includes(selectedDivision.toLowerCase())
      );
    }

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, searchQuery, selectedCategory, selectedDivision, sortBy, vendors]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2C2C2C] flex flex-col font-sans selection:bg-[#D8D2C2]">
      {/* Top Banner Notice */}
      <div className="bg-[#242920] text-[#D8D2C2] text-xs py-1.5 px-4 text-center border-b border-[#353C2F] flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-[#8E9B78] animate-pulse" />
        <span className="font-medium">
          Welcome to <strong>Zafran</strong> — Bangladesh's Premier Tech & Gadgets Marketplace.
          100% Genuine Official Warranty & Instant bKash / COD Checkout!
        </span>
      </div>

      {/* Main Navigation */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Hero Section */}
        <section
          id="hero-banner-section"
          className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#2B3026] via-[#3B4232] to-[#20241C] text-[#FAF9F6] p-6 sm:p-10 shadow-lg border border-[#4F5844]/60"
        >
          {/* Subtle Tech Pattern */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-15 bg-[radial-gradient(#8E9B78_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4F5844]/80 border border-[#6B765D]/60 text-[#EDE8DF] text-xs font-semibold backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>100% Genuine Tech & BTRC Official Warranty</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-[#FAF9F6]">
              Smartphones, Laptops & Premium Gadgets
            </h1>

            <p className="text-[#D8D2C2] text-xs sm:text-sm leading-relaxed max-w-xl">
              Discover official Apple flagships, custom ASUS ROG gaming rigs, Sony noise-cancelling audio,
              DJI creator drones, and genuine fast chargers from Bangladesh's verified tech vendors with nationwide express delivery.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedDivision('all');
                }}
                className="px-5 py-2.5 bg-[#8E9B78] hover:bg-[#9EAB88] text-[#1E2319] text-xs font-extrabold rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
              >
                Explore Tech Catalog
              </button>

              <button
                onClick={() => setActiveModal('vendor-register')}
                className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-[#FAF9F6] text-xs font-bold rounded-xl border border-white/20 backdrop-blur-xs transition-all cursor-pointer"
              >
                Sell on Zafran (ভেন্ডর রেজিস্ট্রেশন)
              </button>
            </div>
          </div>

          {/* Quick Value Trust Props */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-[#4F5844]/70 text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8E9B78] shrink-0" />
              <span className="text-[#EDE8DF]">100% Genuine IMEI / Serial Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#8E9B78] shrink-0" />
              <span className="text-[#EDE8DF]">Fast 64-District Courier Dispatch</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#8E9B78] shrink-0" />
              <span className="text-[#EDE8DF]">Cash on Delivery & EMI Options</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-[#8E9B78] shrink-0" />
              <span className="text-[#EDE8DF]">7-Day Official Replacement Warranty</span>
            </div>
          </div>
        </section>

        {/* Category Pills Bar */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#2C2C2C] flex items-center gap-2">
              <span>Browse by Category</span>
              <span className="text-xs text-[#7D7971] font-normal">
                (পণ্য বিভাগসমূহ)
              </span>
            </h2>
            {selectedCategory !== 'all' && (
              <button
                onClick={() => setSelectedCategory('all')}
                className="text-xs font-bold text-[#5A5A40] hover:underline cursor-pointer"
              >
                Reset Category
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#5A5A40] text-[#FAF9F6] shadow-sm ring-2 ring-[#5A5A40]/30'
                  : 'bg-white text-[#2C2C2C] hover:bg-[#F4F1EA] border border-[#E5E0D8]'
              }`}
            >
              All Categories ({products.length})
            </button>

            {categories.map((c) => {
              const isSelected = selectedCategory === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-[#5A5A40] text-[#FAF9F6] shadow-sm ring-2 ring-[#5A5A40]/30'
                      : 'bg-white text-[#2C2C2C] hover:bg-[#F4F1EA] border border-[#E5E0D8]'
                  }`}
                >
                  <span>{c.name}</span>
                  <span className={`text-[11px] ${isSelected ? 'text-[#D8D2C2]' : 'text-[#7D7971]'}`}>
                    ({c.itemCount})
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Division Regional Filter Bar */}
        <section className="bg-white p-4 rounded-3xl border border-[#E5E0D8] shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#5A5A40]" />
              <span className="text-xs font-black uppercase tracking-wider text-[#2C2C2C]">
                Filter by Bangladesh Division (বিভাগ অনুযায়ী পণ্য):
              </span>
            </div>

            {selectedDivision !== 'all' && (
              <span className="text-xs text-[#7D7971]">
                Showing products from <strong className="text-[#2C2C2C]">{selectedDivision}</strong> division
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedDivision('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selectedDivision === 'all'
                  ? 'bg-[#2C2C2C] text-[#FAF9F6]'
                  : 'bg-[#F4F1EA] text-[#6E6A61] hover:bg-[#EDE8DF]'
              }`}
            >
              All Bangladesh (সমগ্র বাংলাদেশ)
            </button>

            {BANGLADESH_DIVISIONS.map((d) => {
              const isSelected = selectedDivision.toLowerCase() === d.name.toLowerCase();
              return (
                <button
                  key={d.name}
                  onClick={() => setSelectedDivision(d.name)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-1 cursor-pointer ${
                    isSelected
                      ? 'bg-[#5A5A40] text-[#FAF9F6] shadow-xs'
                      : 'bg-[#F4F1EA] text-[#2C2C2C] hover:bg-[#EDE8DF]'
                  }`}
                >
                  <span>{d.name}</span>
                  <span className="text-[10px] opacity-75">({d.nameBn})</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Product Catalog Grid Header */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F4F1EA]/90 p-3.5 rounded-2xl border border-[#E5E0D8]">
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-black text-[#2C2C2C]">
                Marketplace Listings
              </h2>
              <span className="px-2.5 py-0.5 bg-[#EDE8DF] text-[#5A5A40] text-xs font-bold rounded-full border border-[#D8D2C2]">
                {filteredProducts.length} items found
              </span>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#7D7971]" />
              <span className="text-xs font-bold text-[#2C2C2C]">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-white border border-[#D8D2C2] text-[#2C2C2C] text-xs font-semibold rounded-xl px-3 py-1.5 focus:ring-2 focus:ring-[#5A5A40] focus:border-[#5A5A40]"
              >
                <option value="featured">Featured & Recommended</option>
                <option value="price-asc">Price: Low to High (৳)</option>
                <option value="price-desc">Price: High to Low (৳)</option>
                <option value="rating">Top Customer Rated ★</option>
              </select>
            </div>
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#E5E0D8] space-y-4 shadow-xs">
              <div className="w-16 h-16 rounded-full bg-[#F4F1EA] flex items-center justify-center mx-auto text-[#7D7971]">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#2C2C2C]">No matching products found</h3>
              <p className="text-xs text-[#7D7971] max-w-sm mx-auto">
                Try searching with different keywords, or clear your division/category filters to explore all items.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedDivision('all');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          )}
        </section>

        {/* Featured Tech Hubs & Stores Directory */}
        <section className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#2C2C2C] flex items-center gap-2">
                <Store className="w-5 h-5 text-[#5A5A40]" />
                <span>Featured Tech Hubs & Certified Stores</span>
              </h2>
              <p className="text-xs text-[#7D7971] mt-0.5">
                Verified Apple resellers, gaming distributors & gadget hubs across Bangladesh
              </p>
            </div>

            <button
              onClick={() => setActiveModal('vendor-register')}
              className="text-xs font-bold text-[#5A5A40] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Join as Seller</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {vendors
              .filter((v) => v.status === 'approved')
              .map((ven) => (
                <div
                  key={ven.id}
                  className="bg-white p-4 rounded-3xl border border-[#E5E0D8] shadow-xs hover:border-[#5A5A40] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={ven.logoUrl}
                        alt=""
                        className="w-12 h-12 rounded-2xl object-cover border border-[#E5E0D8] bg-[#F4F1EA]"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-[#2C2C2C] truncate">
                          {ven.storeName}
                        </h4>
                        <div className="text-[11px] text-[#7D7971] flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#5A5A40]" />
                          <span>
                            {ven.district}, {ven.division}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-[#6E6A61] line-clamp-2">{ven.description}</p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#E5E0D8] flex items-center justify-between text-xs">
                    <span className="font-bold text-[#8C6D3E] flex items-center gap-1">
                      ★ {ven.rating} ({ven.reviewCount})
                    </span>
                    <span className="text-[#7D7971] text-[11px]">{ven.totalSales} items sold</span>
                  </div>
                </div>
              ))}
          </div>
        </section>
      </main>

      {/* Modals and Drawers Mounted Globally */}
      <ProductDetailsModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderTrackingModal />
      <ReviewModal />
      <VendorDashboard />
      <AdminPanel />
      <UserProfileModal />
      <VendorRegistrationModal />
      <AuthModal />
      <MongoSchemaModal />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MarketplaceContent />
    </StoreProvider>
  );
}
