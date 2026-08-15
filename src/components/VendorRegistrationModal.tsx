import React, { useState } from 'react';
import {
  X,
  Store,
  FileCheck,
  CheckCircle2,
  MapPin,
  Building2,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BANGLADESH_DIVISIONS } from '../data/bangladeshGeo';

export const VendorRegistrationModal: React.FC = () => {
  const { activeModal, setActiveModal, registerVendor } = useStore();

  const [storeName, setStoreName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('017XXXXXXXX');
  const [division, setDivision] = useState('Dhaka');
  const [district, setDistrict] = useState('Dhaka');
  const [tradeLicenseNumber, setTradeLicenseNumber] = useState('');
  const [nidNumber, setNidNumber] = useState('');
  const [description, setDescription] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (activeModal !== 'vendor-register') return null;

  const currentDivData = BANGLADESH_DIVISIONS.find((d) => d.name === division) || BANGLADESH_DIVISIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName || !ownerName || !tradeLicenseNumber) {
      alert('Please fill out all mandatory fields.');
      return;
    }

    registerVendor({
      storeName,
      ownerName,
      email,
      phone,
      division,
      district,
      tradeLicenseNumber,
      nidNumber,
      description,
      logoUrl:
        logoUrl ||
        'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&auto=format&fit=crop&q=80',
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setActiveModal(null);
    }, 2500);
  };

  return (
    <div
      id="vendor-register-modal-overlay"
      className="fixed inset-0 z-50 bg-[#1E2319]/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      onClick={() => setActiveModal(null)}
    >
      <div
        id="vendor-register-modal-content"
        className="bg-[#FAF9F6] rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-[#E5E0D8] relative animate-in fade-in zoom-in-95 text-[#2C2C2C]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setActiveModal(null)}
          className="absolute top-4 right-4 p-2 text-[#7D7971] hover:text-[#2C2C2C] rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-10 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#EDE8DF] text-[#5A5A40] flex items-center justify-center mx-auto border border-[#D8D2C2]">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-extrabold text-[#2C2C2C]">
              Vendor Registration Submitted!
            </h3>
            <p className="text-xs text-[#6E6A61] max-w-md mx-auto">
              Your store application for <strong>{storeName}</strong> has been received with status{' '}
              <span className="text-[#8C6D3B] font-bold bg-[#F5EEDC] border border-[#E2D5B5] px-2 py-0.5 rounded">
                Pending Admin Approval
              </span>
              . Our platform admin will verify your Trade License shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Store className="w-5 h-5 text-[#5A5A40]" />
                <h2 className="text-lg sm:text-xl font-extrabold text-[#2C2C2C]">
                  Register as a Tech Vendor (ভেন্ডর রেজিস্ট্রেশন)
                </h2>
              </div>
              <p className="text-xs text-[#7D7971]">
                Join Zafran — Bangladesh's premier tech & gadgets marketplace. Sell nationwide with automated
                Pathao/RedX/Steadfast pickup.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                  Store / Brand Name (দোকানের নাম) <span className="text-[#8C3E3E]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="e.g. Star Tech Gadget Zone"
                  className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                  Owner Full Name (স্বত্বাধিকারীর নাম) <span className="text-[#8C3E3E]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="e.g. Md. Tariqul Islam"
                  className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                  Official Email <span className="text-[#8C3E3E]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vendor@zafran-tech.com"
                  className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                  Mobile Number (BD Phone) <span className="text-[#8C3E3E]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                  Store Division <span className="text-[#8C3E3E]">*</span>
                </label>
                <select
                  value={division}
                  onChange={(e) => {
                    setDivision(e.target.value);
                    const d = BANGLADESH_DIVISIONS.find((div) => div.name === e.target.value);
                    if (d && d.districts.length > 0) setDistrict(d.districts[0].name);
                  }}
                  className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-semibold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                >
                  {BANGLADESH_DIVISIONS.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                  Store District <span className="text-[#8C3E3E]">*</span>
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-semibold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                >
                  {currentDivData.districts.map((dst) => (
                    <option key={dst.name} value={dst.name}>
                      {dst.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                  Trade License Number (ট্রেড লাইসেন্স নং) <span className="text-[#8C3E3E]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={tradeLicenseNumber}
                  onChange={(e) => setTradeLicenseNumber(e.target.value)}
                  placeholder="TRAD/DNCC/092841/2024"
                  className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-mono text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                  National ID (NID) Number <span className="text-[#8C3E3E]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={nidNumber}
                  onChange={(e) => setNidNumber(e.target.value)}
                  placeholder="10 or 17 digit NID"
                  className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-mono text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                  Store Logo / Banner URL
                </label>
                <input
                  type="url"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                  Store Profile & Products Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your tech store specialties, authorized brands (Apple, ASUS, Sony, DJI), warranty policies, and showroom locations..."
                  className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-3 flex gap-3">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="flex-1 py-2.5 border border-[#D8D2C2] text-[#6E6A61] text-xs font-bold rounded-xl hover:bg-[#F4F1EA] cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <FileCheck className="w-4 h-4" />
                <span>Submit Vendor Application</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
