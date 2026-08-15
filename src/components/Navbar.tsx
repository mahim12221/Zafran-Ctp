import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Store,
  ShieldCheck,
  MapPin,
  Truck,
  HelpCircle,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BANGLADESH_DIVISIONS } from '../data/bangladeshGeo';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    wishlist,
    userProfile,
    activeRole,
    setActiveRole,
    searchQuery,
    setSearchQuery,
    categories,
    selectedCategory,
    setSelectedCategory,
    setActiveModal,
    setSelectedOrderForTracking,
    orders,
    selectedDivisionFilter,
    setSelectedDivisionFilter,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [trackQuery, setTrackQuery] = useState('');
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  const handleQuickTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackQuery.trim()) return;
    const clean = trackQuery.trim().toLowerCase();
    const found = orders.find(
      (o) =>
        o.orderNumber.toLowerCase().includes(clean) ||
        o.id.toLowerCase().includes(clean) ||
        o.courierDetails.trackingId.toLowerCase().includes(clean)
    );
    if (found) {
      setSelectedOrderForTracking(found);
      setActiveModal('order-tracking');
    } else {
      // Default to latest order if any, or show tracking with notice
      if (orders.length > 0) {
        setSelectedOrderForTracking(orders[0]);
        setActiveModal('order-tracking');
      } else {
        alert(`Order "${trackQuery}" not found. Try order ID: BD-84920`);
      }
    }
    setTrackQuery('');
  };

  const defaultAddr = userProfile.addresses.find((a) => a.isDefault) || userProfile.addresses[0];

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E5E0D8] shadow-xs">
      {/* Top Banner Bar */}
      <div className="bg-[#2E3328] text-[#D8D2C2] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[#8E9B78] font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              100% Genuine Bangladeshi Artisans & Verified Local Brands
            </span>
            <span className="hidden md:inline text-[#525B47]">|</span>
            <span className="hidden md:inline text-[#D8D2C2]">
              Cash on Delivery (COD) & bKash / Nagad available nationwide
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* MongoDB Schema Viewer Modal Launcher */}
            <button
              id="btn-open-mongo-schema"
              onClick={() => setActiveModal('mongo-schema')}
              className="flex items-center gap-1.5 text-[#EDE8DF] hover:text-white text-xs font-semibold px-2 py-0.5 bg-[#3B4232] rounded border border-[#4F5844] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-[#A8D5BA]" />
              <span className="hidden sm:inline">MongoDB Schema</span>
            </button>

            {/* Quick Guide modal launcher for user commands & guides */}
            <button
              id="btn-open-terminal-guide"
              onClick={() => setActiveModal('quick-guide')}
              className="flex items-center gap-1.5 text-[#EDE8DF] hover:text-white text-xs font-semibold px-2 py-0.5 bg-[#424A38] rounded border border-[#5A634F] transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3 h-3 text-[#D4AF37]" />
              <span className="hidden sm:inline">Commands & Docs</span>
            </button>

            {/* Auth / Switch Account Modal */}
            <button
              id="btn-open-auth-modal"
              onClick={() => setActiveModal('auth-modal')}
              className="flex items-center gap-1.5 text-[#EDE8DF] hover:text-white text-xs font-semibold px-2 py-0.5 bg-[#5A5A40] rounded border border-[#6E6E50] transition-colors cursor-pointer"
            >
              <User className="w-3 h-3 text-[#EDE8DF]" />
              <span>Login / Register</span>
            </button>

            {/* Role Switcher Switch */}
            <div className="flex items-center bg-[#1E2319] rounded-lg p-0.5 border border-[#3D4435]">
              <button
                id="role-customer-btn"
                onClick={() => {
                  setActiveRole('customer');
                  setActiveModal(null);
                }}
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  activeRole === 'customer'
                    ? 'bg-[#5A5A40] text-[#FAF9F6] shadow-xs'
                    : 'text-[#A8A298] hover:text-white'
                }`}
              >
                Customer
              </button>
              <button
                id="role-vendor-btn"
                onClick={() => {
                  setActiveRole('vendor');
                  setActiveModal('vendor-dashboard');
                }}
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium flex items-center gap-1 transition-colors cursor-pointer ${
                  activeRole === 'vendor'
                    ? 'bg-[#8C6D3E] text-white shadow-xs'
                    : 'text-[#A8A298] hover:text-white'
                }`}
              >
                <Store className="w-3 h-3" />
                Vendor
              </button>
              <button
                id="role-admin-btn"
                onClick={() => {
                  setActiveRole('admin');
                  setActiveModal('admin-panel');
                }}
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium flex items-center gap-1 transition-colors cursor-pointer ${
                  activeRole === 'admin'
                    ? 'bg-[#4A5D4E] text-white shadow-xs'
                    : 'text-[#A8A298] hover:text-white'
                }`}
              >
                <ShieldCheck className="w-3 h-3" />
                Admin
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#2C2C2C] hover:bg-[#F4F1EA] rounded-lg cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <div
              onClick={() => {
                setSelectedCategory(null);
                setSearchQuery('');
                setActiveModal(null);
              }}
              className="cursor-pointer flex items-center gap-2.5"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2B3026] to-[#484F3F] flex items-center justify-center text-[#FAF9F6] shadow-sm border border-[#525B47]">
                <span className="font-black text-xl tracking-tight text-[#D4AF37]">Z</span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl tracking-tight text-[#2C2C2C] font-serif">Zafran</span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] rounded">
                    Tech & Gadgets
                  </span>
                </div>
                <p className="text-[11px] text-[#7D7971] hidden sm:block">
                  প্রিমিয়াম গ্যাজেট ও অথেনটিক টেকনোলজি
                </p>
              </div>
            </div>
          </div>

          {/* Location Delivery Selector (Cascading Bangladesh dropdown) */}
          <div className="relative hidden xl:block">
            <button
              id="btn-location-selector"
              onClick={() => setShowLocationPicker(!showLocationPicker)}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#F4F1EA] hover:bg-[#EDE8DF] border border-[#E5E0D8] rounded-xl text-left transition-colors cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#5A5A40] shrink-0" />
              <div className="text-xs">
                <div className="text-[#7D7971] text-[10px] leading-tight">Deliver To</div>
                <div className="font-semibold text-[#2C2C2C] truncate max-w-[130px]">
                  {defaultAddr ? `${defaultAddr.district}, ${defaultAddr.upazila}` : 'Dhaka, Mirpur'}
                </div>
              </div>
            </button>

            {showLocationPicker && (
              <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-2xl shadow-xl border border-[#E5E0D8] p-3 z-50 animate-in fade-in zoom-in-95">
                <div className="text-xs font-bold text-[#2C2C2C] mb-2 flex items-center justify-between">
                  <span>Filter by Division</span>
                  <button
                    onClick={() => setShowLocationPicker(false)}
                    className="text-[#7D7971] hover:text-[#2C2C2C] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-1 max-h-48 overflow-y-auto text-xs">
                  <button
                    onClick={() => {
                      setSelectedDivisionFilter('all');
                      setShowLocationPicker(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg cursor-pointer ${
                      selectedDivisionFilter === 'all'
                        ? 'bg-[#EDE8DF] text-[#5A5A40] font-semibold'
                        : 'text-[#2C2C2C] hover:bg-[#F4F1EA]'
                    }`}
                  >
                    All Bangladesh (সকল বিভাগ)
                  </button>
                  {BANGLADESH_DIVISIONS.map((div) => (
                    <button
                      key={div.name}
                      onClick={() => {
                        setSelectedDivisionFilter(div.name);
                        setShowLocationPicker(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${
                        selectedDivisionFilter === div.name
                          ? 'bg-[#EDE8DF] text-[#5A5A40] font-semibold'
                          : 'text-[#2C2C2C] hover:bg-[#F4F1EA]'
                      }`}
                    >
                      <span>{div.name}</span>
                      <span className="text-[11px] text-[#7D7971]">{div.nameBn}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Search Box */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <input
                id="main-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search iPhone, MacBook, ROG Laptop, Sony ANC, Drones, GaN Chargers..."
                className="w-full pl-10 pr-24 py-2 bg-white hover:bg-[#F4F1EA]/60 focus:bg-white border border-[#D8D2C2] rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-[#5A5A40] focus:border-[#5A5A40] transition-all text-[#2C2C2C]"
              />
              <Search className="w-4 h-4 text-[#7D7971] absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-20 top-1/2 -translate-y-1/2 text-[#7D7971] hover:text-[#2C2C2C] p-1 text-xs cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                id="btn-search-submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-semibold rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                Search
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Quick Track Button */}
            <form onSubmit={handleQuickTrack} className="hidden md:flex items-center">
              <div className="relative">
                <input
                  id="track-order-input"
                  type="text"
                  placeholder="Track Order ID (e.g. ZAF-84920)"
                  value={trackQuery}
                  onChange={(e) => setTrackQuery(e.target.value)}
                  className="w-44 pl-8 pr-2 py-1.5 bg-white border border-[#D8D2C2] rounded-xl text-xs focus:outline-hidden focus:ring-1 focus:ring-[#5A5A40] text-[#2C2C2C]"
                />
                <Truck className="w-3.5 h-3.5 text-[#7D7971] absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </form>

            {/* Direct Open Latest Order Tracking */}
            <button
              id="btn-open-tracking-modal"
              onClick={() => {
                if (orders.length > 0) {
                  setSelectedOrderForTracking(orders[0]);
                }
                setActiveModal('order-tracking');
              }}
              title="Track Order"
              className="p-2 text-[#2C2C2C] hover:text-[#5A5A40] hover:bg-[#EDE8DF] rounded-xl transition-colors relative cursor-pointer"
            >
              <Truck className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            <button
              id="btn-wishlist"
              onClick={() => setActiveModal('user-profile')}
              title="Wishlist"
              className="p-2 text-[#2C2C2C] hover:text-[#8C6D3E] hover:bg-[#EDE8DF] rounded-xl transition-colors relative cursor-pointer"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#8C6D3E] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              id="btn-cart-drawer"
              onClick={() => setActiveModal('cart-drawer')}
              className="flex items-center gap-2 px-3 py-2 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#D4AF37] text-[#1E2319] text-[10px] font-extrabold rounded-full flex items-center justify-center animate-bounce">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-semibold text-xs">
                Cart {cartCount > 0 && `(${cartCount})`}
              </span>
            </button>

            {/* User Profile */}
            <button
              id="btn-user-profile"
              onClick={() => setActiveModal('user-profile')}
              className="p-1.5 text-[#2C2C2C] hover:bg-[#EDE8DF] rounded-xl border border-[#E5E0D8] flex items-center gap-2 transition-colors cursor-pointer bg-white"
            >
              <img
                src={userProfile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                alt={userProfile.name}
                className="w-7 h-7 rounded-lg object-cover"
              />
              <span className="hidden lg:inline text-xs font-semibold text-[#2C2C2C] pr-1 truncate max-w-[90px]">
                {userProfile.name.split(' ')[0]}
              </span>
            </button>
          </div>
        </div>

        {/* Category Pill Bar */}
        <div className="mt-3 pt-2 border-t border-[#E5E0D8] flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              id="cat-all"
              onClick={() => setSelectedCategory(null)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === null
                  ? 'bg-[#2C2C2C] text-[#FAF9F6] shadow-xs'
                  : 'bg-[#F4F1EA] text-[#2C2C2C] hover:bg-[#EDE8DF]'
              }`}
            >
              All Products (সব পণ্য)
            </button>

            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`cat-${cat.id}`}
                  onClick={() => setSelectedCategory(isSelected ? null : cat.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#5A5A40] text-[#FAF9F6] shadow-xs'
                      : 'bg-[#F4F1EA] text-[#2C2C2C] hover:bg-[#EDE8DF]'
                  }`}
                >
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Become a Vendor quick CTA */}
          <button
            id="btn-register-vendor-nav"
            onClick={() => setActiveModal('vendor-register')}
            className="hidden sm:flex items-center gap-1 text-xs font-semibold text-[#5A5A40] hover:text-[#383E31] bg-[#EDE8DF] hover:bg-[#E2DCD0] px-3 py-1 rounded-lg border border-[#D8D2C2] shrink-0 transition-colors cursor-pointer"
          >
            <Store className="w-3.5 h-3.5" />
            <span>Become a Vendor (দোকান খুলুন)</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF9F6] border-b border-[#E5E0D8] p-4 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setActiveRole('customer');
                setActiveModal(null);
                setMobileMenuOpen(false);
              }}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                activeRole === 'customer' ? 'bg-[#5A5A40] text-[#FAF9F6]' : 'bg-[#F4F1EA] text-[#2C2C2C]'
              }`}
            >
              <User className="w-4 h-4" /> Customer Shop
            </button>
            <button
              onClick={() => {
                setActiveRole('vendor');
                setActiveModal('vendor-dashboard');
                setMobileMenuOpen(false);
              }}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                activeRole === 'vendor' ? 'bg-[#8C6D3E] text-white' : 'bg-[#F4F1EA] text-[#2C2C2C]'
              }`}
            >
              <Store className="w-4 h-4" /> Vendor Hub
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setActiveRole('admin');
                setActiveModal('admin-panel');
                setMobileMenuOpen(false);
              }}
              className="p-2 rounded-xl text-xs font-semibold bg-[#EDE8DF] text-[#4A5D4E] border border-[#D8D2C2] flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" /> Admin Portal
            </button>
            <button
              onClick={() => {
                setActiveModal('quick-guide');
                setMobileMenuOpen(false);
              }}
              className="p-2 rounded-xl text-xs font-semibold bg-[#EDE8DF] text-[#8C6D3E] border border-[#D8D2C2] flex items-center justify-center gap-2 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" /> Kali & Hosting Guide
            </button>
          </div>

          <div className="border-t border-[#E5E0D8] pt-3">
            <label className="text-xs font-bold text-[#2C2C2C] block mb-1">Filter by Division:</label>
            <select
              value={selectedDivisionFilter}
              onChange={(e) => {
                setSelectedDivisionFilter(e.target.value);
                setMobileMenuOpen(false);
              }}
              className="w-full p-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C]"
            >
              <option value="all">All Bangladesh (সকল বিভাগ)</option>
              {BANGLADESH_DIVISIONS.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name} ({d.nameBn})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </header>
  );
};
