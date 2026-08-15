import React from 'react';
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  MapPin,
  Mail,
  Phone,
  Store,
  Terminal,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { setActiveModal, setSelectedDivisionFilter } = useStore();

  return (
    <footer id="main-footer" className="bg-[#242A1D] text-[#D8D2C2] border-t border-[#383E31] mt-16">
      {/* Value Proposition Highlights */}
      <div className="border-b border-[#383E31] py-8 bg-[#1E2319]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#2E3626] border border-[#4A543E] flex items-center justify-center text-[#D8D2C2] shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#FAF9F6] uppercase tracking-wider">Fast Nationwide Delivery</h4>
                <p className="text-[11px] text-[#A8A295]">Pathao & RedX express 64 districts</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#2E3626] border border-[#4A543E] flex items-center justify-center text-[#D8D2C2] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#FAF9F6] uppercase tracking-wider">100% Secure MFS & COD</h4>
                <p className="text-[11px] text-[#A8A295]">bKash, Nagad, Cards & Cash on Delivery</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#2E3626] border border-[#4A543E] flex items-center justify-center text-[#D8D2C2] shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#FAF9F6] uppercase tracking-wider">7 Days Replacement Warranty</h4>
                <p className="text-[11px] text-[#A8A295]">Guaranteed 100% genuine tech gadgets</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#2E3626] border border-[#4A543E] flex items-center justify-center text-[#D8D2C2] shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#FAF9F6] uppercase tracking-wider">24/7 Bangla & Eng Support</h4>
                <p className="text-[11px] text-[#A8A295]">Live chat & hotline assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#5A5A40] border border-[#717154] flex items-center justify-center text-[#D4AF37] font-black text-lg">
                Z
              </div>
              <span className="font-extrabold text-xl text-[#FAF9F6] font-serif">Zafran</span>
            </div>
            <p className="text-xs text-[#A8A295] leading-relaxed max-w-sm">
              Bangladesh's premier multi-vendor tech & gadgets marketplace. Official warranty smartphones, gaming PCs, audio gear, creator gear, and accessories delivered across 64 districts.
            </p>
            <div className="space-y-1.5 text-xs text-[#A8A295]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D8D2C2]" />
                <span>Level 8, BCS Computer City (IDB Bhaban), Agargaon, Dhaka-1207</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D8D2C2]" />
                <span>+880 9612-ZAFRAN (923726)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D8D2C2]" />
                <span>support@zafran-tech.com</span>
              </div>
            </div>
          </div>

          {/* Regional Hubs */}
          <div>
            <h5 className="text-xs font-bold text-[#FAF9F6] uppercase tracking-wider mb-3">Divisions We Serve</h5>
            <ul className="space-y-1.5 text-xs text-[#A8A295]">
              <li>
                <button
                  onClick={() => setSelectedDivisionFilter('Dhaka')}
                  className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  Dhaka Division (ঢাকা)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedDivisionFilter('Chattogram')}
                  className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  Chattogram Division (চট্টগ্রাম)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedDivisionFilter('Sylhet')}
                  className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  Sylhet Division (সিলেট)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedDivisionFilter('Rajshahi')}
                  className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  Rajshahi Division (রাজশাহী)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedDivisionFilter('Khulna')}
                  className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  Khulna Division (খুলনা)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedDivisionFilter('Rangpur')}
                  className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  Rangpur Division (রংপুর)
                </button>
              </li>
            </ul>
          </div>

          {/* Local Vendors & Partnerships */}
          <div>
            <h5 className="text-xs font-bold text-[#FAF9F6] uppercase tracking-wider mb-3">For Vendors</h5>
            <ul className="space-y-1.5 text-xs text-[#A8A295]">
              <li>
                <button
                  onClick={() => setActiveModal('vendor-register')}
                  className="text-[#FAF9F6] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Store className="w-3 h-3 text-[#D8D2C2]" /> Sell on Zafran
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveModal('vendor-dashboard')}
                  className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  Vendor Center Login
                </button>
              </li>
              <li>
                <span className="text-[#7D7971]">0% Commission First 30 Days</span>
              </li>
              <li>
                <span className="text-[#7D7971]">Same-day bKash Merchant Payout</span>
              </li>
              <li>
                <span className="text-[#7D7971]">Packaging Materials Support</span>
              </li>
            </ul>
          </div>

          {/* Developer & Kali Linux / Free MongoDB Guide */}
          <div>
            <h5 className="text-xs font-bold text-[#FAF9F6] uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#D8D2C2]" />
              Dev & Deployment
            </h5>
            <ul className="space-y-1.5 text-xs text-[#A8A295]">
              <li>
                <button
                  onClick={() => setActiveModal('quick-guide')}
                  className="text-[#FAF9F6] hover:underline font-medium cursor-pointer"
                >
                  Kali Linux Terminal Commands
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveModal('quick-guide')}
                  className="text-[#FAF9F6] hover:underline font-medium cursor-pointer"
                >
                  Free MongoDB Atlas Setup
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveModal('quick-guide')}
                  className="text-[#FAF9F6] hover:underline font-medium cursor-pointer"
                >
                  GitHub Push & Free Vercel / Render Hosting
                </button>
              </li>
              <li className="pt-2 text-[11px] text-[#7D7971]">
                100% Free stack: Node.js, Express, React & Mongo Atlas.
              </li>
            </ul>
          </div>
        </div>

        {/* Accepted Payment & Delivery Partners */}
        <div className="mt-12 pt-6 border-t border-[#383E31] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8A295]">
            <span className="font-semibold text-[#FAF9F6]">Supported Payments:</span>
            <span className="px-2 py-0.5 bg-[#2E3626] text-[#FAF9F6] border border-[#4A543E] rounded font-bold">bKash</span>
            <span className="px-2 py-0.5 bg-[#2E3626] text-[#FAF9F6] border border-[#4A543E] rounded font-bold">Nagad</span>
            <span className="px-2 py-0.5 bg-[#2E3626] text-[#FAF9F6] border border-[#4A543E] rounded font-bold">Rocket</span>
            <span className="px-2 py-0.5 bg-[#2E3626] text-[#FAF9F6] border border-[#4A543E] rounded font-bold">VISA</span>
            <span className="px-2 py-0.5 bg-[#2E3626] text-[#FAF9F6] border border-[#4A543E] rounded font-bold">Mastercard</span>
            <span className="px-2 py-0.5 bg-[#5A5A40] text-[#FAF9F6] border border-[#717154] rounded font-bold">Cash On Delivery</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8A295]">
            <span className="font-semibold text-[#FAF9F6]">Courier Partners:</span>
            <span className="px-2 py-0.5 bg-[#2E3626] text-[#FAF9F6] border border-[#4A543E] rounded font-medium">Pathao</span>
            <span className="px-2 py-0.5 bg-[#2E3626] text-[#FAF9F6] border border-[#4A543E] rounded font-medium">RedX</span>
            <span className="px-2 py-0.5 bg-[#2E3626] text-[#FAF9F6] border border-[#4A543E] rounded font-medium">Steadfast</span>
            <span className="px-2 py-0.5 bg-[#2E3626] text-[#FAF9F6] border border-[#4A543E] rounded font-medium">Paperfly</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-4 border-t border-[#383E31] text-center text-xs text-[#7D7971]">
          © {new Date().getFullYear()} Zafran Tech & Gadgets Ltd. All rights reserved. Crafted for Bangladesh gadget enthusiasts.
        </div>
      </div>
    </footer>
  );
};
