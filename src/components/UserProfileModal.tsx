import React, { useState } from 'react';
import {
  X,
  User,
  MapPin,
  CreditCard,
  Settings,
  Heart,
  Package,
  Plus,
  Trash2,
  Check,
  Truck,
  ShieldCheck,
  Star,
  Award,
  Smartphone,
  Globe,
  Bell,
  Wallet,
  Database,
  ExternalLink,
  Edit2,
  RefreshCw,
  LogOut,
  UserPlus
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BANGLADESH_DIVISIONS } from '../data/bangladeshGeo';
import { PaymentCard, SavedMFSWallet, UserAddress } from '../types';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80',
];

export const UserProfileModal: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    users,
    userProfile,
    updateProfile,
    updatePreferences,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    addPaymentCard,
    deletePaymentCard,
    addSavedMFS,
    deleteSavedMFS,
    orders,
    setSelectedOrderForTracking,
    wishlist,
    products,
    formatBDT,
    setSelectedProduct,
    setSelectedProductForReview,
    addToCart,
    logout,
    switchUser
  } = useStore();

  const [activeTab, setActiveTab] = useState<
    'profile' | 'addresses' | 'wallets' | 'orders' | 'wishlist' | 'preferences'
  >('profile');

  // Profile Edit
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);
  const [avatarUrl, setAvatarUrl] = useState(userProfile.avatarUrl || PRESET_AVATARS[0]);
  const [gender, setGender] = useState(userProfile.gender || 'prefer_not_to_say');
  const [dateOfBirth, setDateOfBirth] = useState(userProfile.dateOfBirth || '');
  const [bio, setBio] = useState(userProfile.bio || '');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Address Management
  const [showAddAddr, setShowAddAddr] = useState(false);
  const [editingAddrId, setEditingAddrId] = useState<string | null>(null);
  const [addrTitle, setAddrTitle] = useState('Home');
  const [addrReceiver, setAddrReceiver] = useState(userProfile.name);
  const [addrPhone, setAddrPhone] = useState(userProfile.phone);
  const [addrDivision, setAddrDivision] = useState(userProfile.division || 'Dhaka');
  const [addrDistrict, setAddrDistrict] = useState(userProfile.district || 'Dhaka');
  const [addrUpazila, setAddrUpazila] = useState(userProfile.upazila || 'Mirpur');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrLandmark, setAddrLandmark] = useState('');
  const [addrPostal, setAddrPostal] = useState('');

  // Mobile Banking Form
  const [showAddMFS, setShowAddMFS] = useState(false);
  const [mfsProvider, setMfsProvider] = useState<'bkash' | 'nagad' | 'rocket'>('bkash');
  const [mfsNumber, setMfsNumber] = useState('');
  const [mfsName, setMfsName] = useState('');

  // New Card Form
  const [showAddCard, setShowAddCard] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState(userProfile.name.toUpperCase());
  const [cardExpiry, setCardExpiry] = useState('');

  if (activeModal !== 'user-profile') return null;

  // Division / District cascading logic for address form
  const handleDivisionChange = (divName: string) => {
    setAddrDivision(divName);
    const div = BANGLADESH_DIVISIONS.find((d) => d.name === divName);
    if (div && div.districts.length > 0) {
      setAddrDistrict(div.districts[0].name);
      if (div.districts[0].upazilas.length > 0) {
        setAddrUpazila(div.districts[0].upazilas[0]);
      }
    }
  };

  const handleDistrictChange = (distName: string) => {
    setAddrDistrict(distName);
    const currentDiv = BANGLADESH_DIVISIONS.find((d) => d.name === addrDivision);
    const currentDist = currentDiv?.districts.find((dist) => dist.name === distName);
    if (currentDist && currentDist.upazilas.length > 0) {
      setAddrUpazila(currentDist.upazilas[0]);
    }
  };

  const currentDivData = BANGLADESH_DIVISIONS.find((d) => d.name === addrDivision);
  const currentDistData = currentDivData?.districts.find((d) => d.name === addrDistrict);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      email,
      phone,
      avatarUrl,
      gender: gender as any,
      dateOfBirth,
      bio,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrStreet.trim()) return;

    if (editingAddrId) {
      updateAddress(editingAddrId, {
        title: addrTitle,
        receiverName: addrReceiver,
        phone: addrPhone,
        division: addrDivision,
        district: addrDistrict,
        upazila: addrUpazila,
        streetAddress: addrStreet,
        landmark: addrLandmark,
        postalCode: addrPostal,
      });
      setEditingAddrId(null);
    } else {
      addAddress({
        title: addrTitle,
        receiverName: addrReceiver,
        phone: addrPhone,
        division: addrDivision,
        district: addrDistrict,
        upazila: addrUpazila,
        streetAddress: addrStreet,
        landmark: addrLandmark,
        postalCode: addrPostal,
        isDefault: userProfile.addresses.length === 0,
      });
    }

    setShowAddAddr(false);
    setAddrStreet('');
    setAddrLandmark('');
    setAddrPostal('');
  };

  const startEditAddress = (addr: UserAddress) => {
    setEditingAddrId(addr.id);
    setAddrTitle(addr.title);
    setAddrReceiver(addr.receiverName);
    setAddrPhone(addr.phone);
    setAddrDivision(addr.division);
    setAddrDistrict(addr.district);
    setAddrUpazila(addr.upazila);
    setAddrStreet(addr.streetAddress);
    setAddrLandmark(addr.landmark || '');
    setAddrPostal(addr.postalCode || '');
    setShowAddAddr(true);
  };

  const handleSaveMFS = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mfsNumber.trim()) return;
    addSavedMFS({
      provider: mfsProvider,
      accountNumber: mfsNumber,
      accountName: mfsName || `${userProfile.name}'s ${mfsProvider.toUpperCase()}`,
      isDefault: (userProfile.savedMFS || []).length === 0,
    });
    setShowAddMFS(false);
    setMfsNumber('');
    setMfsName('');
  };

  const handleSaveNewCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !cardExpiry) return;
    const cleanNum = cardNumber.replace(/\s/g, '');
    const brand = cleanNum.startsWith('4') ? 'visa' : cleanNum.startsWith('3') ? 'amex' : 'mastercard';
    addPaymentCard({
      cardNumber: `•••• •••• •••• ${cleanNum.slice(-4) || '4242'}`,
      cardHolder: cardHolder.toUpperCase(),
      expiry: cardExpiry,
      brand,
      isDefault: userProfile.savedCards.length === 0,
    });
    setShowAddCard(false);
    setCardNumber('');
    setCardExpiry('');
  };

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div
      id="user-profile-modal-overlay"
      className="fixed inset-0 z-50 bg-[#1E2319]/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      onClick={() => setActiveModal(null)}
    >
      <div
        id="user-profile-modal-content"
        className="bg-[#FAF9F6] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E5E0D8] relative animate-in fade-in zoom-in-95 text-[#2C2C2C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#E5E0D8] flex items-center justify-between bg-[#F4F1EA] rounded-t-3xl">
          <div className="flex items-center gap-3">
            <img
              src={
                userProfile.avatarUrl ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
              }
              alt=""
              className="w-14 h-14 rounded-2xl object-cover border-2 border-[#D8D2C2] shadow-xs"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-[#2C2C2C]">
                  {userProfile.name}
                </h2>
                <span className="px-2 py-0.5 bg-[#242A1D] text-[#FAF9F6] text-[10px] font-black uppercase rounded-lg tracking-wider">
                  {userProfile.role}
                </span>
                <span className="px-2 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-[10px] font-black rounded-lg flex items-center gap-1">
                  <Award className="w-3 h-3" /> {userProfile.loyaltyPoints || 0} Points
                </span>
              </div>
              <p className="text-xs text-[#7D7971] mt-0.5">
                {userProfile.email} • {userProfile.phone} • {userProfile.division || 'Dhaka'}, BD
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveModal('auth-modal')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#D8D2C2] hover:bg-[#EDE8DF] rounded-xl text-xs font-bold text-[#2C2C2C] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#5A5A40]" />
              <span>Switch User</span>
            </button>
            <button
              onClick={() => setActiveModal(null)}
              className="p-2 text-[#7D7971] hover:text-[#2C2C2C] hover:bg-[#EDE8DF] rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-4 sm:px-6 pt-4 border-b border-[#E5E0D8] flex items-center gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-[#242A1D] text-[#FAF9F6]'
                : 'bg-[#F4F1EA] text-[#6E6A61] border border-[#E5E0D8] hover:bg-[#EDE8DF]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Profile & Bio</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'addresses'
                ? 'bg-[#242A1D] text-[#FAF9F6]'
                : 'bg-[#F4F1EA] text-[#6E6A61] border border-[#E5E0D8] hover:bg-[#EDE8DF]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Address Book ({userProfile.addresses.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('wallets')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'wallets'
                ? 'bg-[#242A1D] text-[#FAF9F6]'
                : 'bg-[#F4F1EA] text-[#6E6A61] border border-[#E5E0D8] hover:bg-[#EDE8DF]'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span>bKash / Nagad & Cards ({(userProfile.savedMFS?.length || 0) + userProfile.savedCards.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#242A1D] text-[#FAF9F6]'
                : 'bg-[#F4F1EA] text-[#6E6A61] border border-[#E5E0D8] hover:bg-[#EDE8DF]'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'wishlist'
                ? 'bg-[#242A1D] text-[#FAF9F6]'
                : 'bg-[#F4F1EA] text-[#6E6A61] border border-[#E5E0D8] hover:bg-[#EDE8DF]'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Wishlist ({wishlist.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('preferences')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'preferences'
                ? 'bg-[#242A1D] text-[#FAF9F6]'
                : 'bg-[#F4F1EA] text-[#6E6A61] border border-[#E5E0D8] hover:bg-[#EDE8DF]'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Preferences</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-4 sm:p-6">
          {/* 1. PERSONAL PROFILE */}
          {activeTab === 'profile' && (
            <div className="space-y-5 max-w-2xl">
              {saveSuccess && (
                <div className="p-3.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-xs font-bold rounded-2xl flex items-center gap-2 animate-in fade-in">
                  <Check className="w-4 h-4 text-[#5A5A40]" /> Your personal profile and preferences have been updated!
                </div>
              )}

              {/* Avatar Picker */}
              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] mb-2">
                  Select Profile Avatar
                </label>
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {PRESET_AVATARS.map((url, i) => (
                    <img
                      key={i}
                      src={url}
                      alt={`Avatar ${i}`}
                      onClick={() => setAvatarUrl(url)}
                      className={`w-12 h-12 rounded-2xl object-cover cursor-pointer border-2 transition-all ${
                        avatarUrl === url
                          ? 'border-[#5A5A40] scale-105 shadow-md'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[#2C2C2C] mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C2C2C] mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                      Mobile Number (Bangladesh)
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs font-medium text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C2C2C] mb-1">Gender</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    >
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                      <option value="prefer_not_to_say">Prefer not to say</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C2C2C] mb-1">Date of Birth</label>
                    <input
                      type="date"
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                      Custom Avatar URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={avatarUrl}
                      onChange={(e) => setAvatarUrl(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">About / Bio</label>
                  <textarea
                    rows={2}
                    placeholder="Tell local vendors and community about your preferences..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                  >
                    Save Profile Changes
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveModal('mongo-schema')}
                    className="text-xs text-[#5A5A40] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Database className="w-3.5 h-3.5" />
                    <span>View MongoDB Schema</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 2. SAVED ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold text-[#2C2C2C]">
                    Bangladesh Delivery Address Book
                  </h3>
                  <p className="text-[11px] text-[#7D7971]">
                    Manage delivery destinations across all 8 divisions and 64 districts
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingAddrId(null);
                    setAddrStreet('');
                    setAddrLandmark('');
                    setShowAddAddr(!showAddAddr);
                  }}
                  className="px-3.5 py-2 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Address
                </button>
              </div>

              {/* Add/Edit Address Form */}
              {showAddAddr && (
                <form
                  onSubmit={handleSaveAddress}
                  className="p-5 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] space-y-3.5 animate-in fade-in"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-[#2C2C2C]">
                      {editingAddrId ? 'Edit Address' : 'Add New Bangladesh Delivery Location'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowAddAddr(false)}
                      className="text-xs text-[#7D7971] hover:text-[#2C2C2C]"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-semibold text-[#6E6A61]">Address Tag / Title</label>
                      <input
                        type="text"
                        value={addrTitle}
                        onChange={(e) => setAddrTitle(e.target.value)}
                        placeholder="Home / Office / Village / Parents"
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-[#6E6A61]">
                        Receiver Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={addrReceiver}
                        onChange={(e) => setAddrReceiver(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-[#6E6A61]">
                        Receiver Contact Phone
                      </label>
                      <input
                        type="tel"
                        required
                        value={addrPhone}
                        onChange={(e) => setAddrPhone(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-[#6E6A61]">Postal / Zip Code</label>
                      <input
                        type="text"
                        placeholder="e.g. 1216"
                        value={addrPostal}
                        onChange={(e) => setAddrPostal(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-[#6E6A61]">Division</label>
                      <select
                        value={addrDivision}
                        onChange={(e) => handleDivisionChange(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none font-semibold"
                      >
                        {BANGLADESH_DIVISIONS.map((d) => (
                          <option key={d.name} value={d.name}>
                            {d.name} ({d.nameBn})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-[#6E6A61]">District</label>
                      <select
                        value={addrDistrict}
                        onChange={(e) => handleDistrictChange(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none font-semibold"
                      >
                        {currentDivData?.districts.map((dist) => (
                          <option key={dist.name} value={dist.name}>
                            {dist.name} ({dist.nameBn})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-[#6E6A61]">
                        Upazila / Thana
                      </label>
                      <select
                        value={addrUpazila}
                        onChange={(e) => setAddrUpazila(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      >
                        {currentDistData?.upazilas.map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-[#6E6A61]">
                        Landmark / Delivery Instructions
                      </label>
                      <input
                        type="text"
                        placeholder="Near Metro Station #12 / Mosque gate"
                        value={addrLandmark}
                        onChange={(e) => setAddrLandmark(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-semibold text-[#6E6A61]">
                        Street / House / Road Address *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="House 42, Road 11, Block D"
                        value={addrStreet}
                        onChange={(e) => setAddrStreet(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] rounded-xl text-xs font-bold cursor-pointer"
                    >
                      {editingAddrId ? 'Update Address' : 'Save Address to Book'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddAddr(false)}
                      className="px-4 py-2.5 border border-[#D8D2C2] rounded-xl text-xs font-bold hover:bg-[#FAF9F6] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Address List Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {userProfile.addresses.map((a) => (
                  <div
                    key={a.id}
                    className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] space-y-2 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-black text-xs text-[#2C2C2C]">{a.title}</span>
                        {a.isDefault ? (
                          <span className="px-2 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-[10px] font-black rounded-md">
                            Default Address
                          </span>
                        ) : (
                          <button
                            onClick={() => setDefaultAddress(a.id)}
                            className="text-[11px] text-[#5A5A40] hover:underline font-bold cursor-pointer"
                          >
                            Set Default
                          </button>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-[#2C2C2C] mt-1.5">{a.streetAddress}</div>
                      {a.landmark && (
                        <div className="text-[11px] text-[#5A5A40] italic">
                          Landmark: {a.landmark}
                        </div>
                      )}
                      <div className="text-[11px] text-[#7D7971] mt-1">
                        {a.upazila}, {a.district}, {a.division} {a.postalCode ? `(${a.postalCode})` : ''}
                      </div>
                      <div className="text-[11px] text-[#7D7971]">
                        Recipient: {a.receiverName} • {a.phone}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#E5E0D8] flex items-center justify-between">
                      <button
                        onClick={() => startEditAddress(a)}
                        className="text-[#5A5A40] hover:text-[#2C2C2C] text-xs flex items-center gap-1 font-semibold cursor-pointer"
                      >
                        <Edit2 className="w-3 h-3" /> Edit
                      </button>
                      <button
                        onClick={() => deleteAddress(a.id)}
                        className="text-[#8C3E3E] hover:text-rose-800 text-xs flex items-center gap-1 font-semibold cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. MOBILE BANKING & CARDS */}
          {activeTab === 'wallets' && (
            <div className="space-y-6">
              {/* bKash / Nagad / Rocket */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-[#2C2C2C]">
                      Saved Mobile Financial Services (MFS)
                    </h3>
                    <p className="text-[11px] text-[#7D7971]">
                      Direct 1-tap OTP authorization for bKash, Nagad, and Rocket
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAddMFS(!showAddMFS)}
                    className="px-3 py-1.5 bg-[#E2136E] hover:bg-[#c20f5c] text-white text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" /> Link MFS Wallet
                  </button>
                </div>

                {showAddMFS && (
                  <form
                    onSubmit={handleSaveMFS}
                    className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] space-y-3 max-w-md animate-in fade-in"
                  >
                    <h4 className="text-xs font-bold text-[#2C2C2C]">Link New Mobile Wallet</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {(['bkash', 'nagad', 'rocket'] as const).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setMfsProvider(p)}
                          className={`p-2 rounded-xl text-xs font-bold capitalize border transition-all cursor-pointer ${
                            mfsProvider === p
                              ? p === 'bkash'
                                ? 'bg-[#E2136E] text-white border-[#E2136E]'
                                : p === 'nagad'
                                ? 'bg-[#F7941D] text-white border-[#F7941D]'
                                : 'bg-[#8B2C8C] text-white border-[#8B2C8C]'
                              : 'bg-white text-[#2C2C2C] border-[#D8D2C2]'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-[#6E6A61]">
                        Account Mobile Number (01XXXXXXXXX)
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="01712345678"
                        value={mfsNumber}
                        onChange={(e) => setMfsNumber(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs font-mono text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-[#6E6A61]">
                        Account Label / Name
                      </label>
                      <input
                        type="text"
                        placeholder="Personal bKash / Salary Wallet"
                        value={mfsName}
                        onChange={(e) => setMfsName(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      />
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] rounded-xl text-xs font-bold cursor-pointer"
                      >
                        Save Wallet
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddMFS(false)}
                        className="px-3 py-2 border border-[#D8D2C2] rounded-xl text-xs font-bold hover:bg-[#FAF9F6] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(userProfile.savedMFS || []).map((m) => (
                    <div
                      key={m.id}
                      className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white text-xs ${
                            m.provider === 'bkash'
                              ? 'bg-[#E2136E]'
                              : m.provider === 'nagad'
                              ? 'bg-[#F7941D]'
                              : 'bg-[#8B2C8C]'
                          }`}
                        >
                          {m.provider === 'bkash' ? 'bK' : m.provider === 'nagad' ? 'NG' : 'RK'}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#2C2C2C] capitalize">
                            {m.accountName || `${m.provider} Wallet`}
                          </div>
                          <div className="text-xs font-mono text-[#7D7971]">{m.accountNumber}</div>
                        </div>
                      </div>

                      <button
                        onClick={() => deleteSavedMFS(m.id)}
                        className="text-[#8C3E3E] hover:text-rose-800 p-1.5 rounded-lg hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Credit / Debit Cards */}
              <div className="space-y-3 pt-3 border-t border-[#E5E0D8]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-[#2C2C2C]">
                      Saved Credit & Debit Cards
                    </h3>
                    <p className="text-[11px] text-[#7D7971]">
                      Encrypted card tokenization for instant checkout
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAddCard(!showAddCard)}
                    className="px-3 py-1.5 bg-[#242A1D] hover:bg-[#1E2319] text-[#FAF9F6] text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Card
                  </button>
                </div>

                {showAddCard && (
                  <form
                    onSubmit={handleSaveNewCard}
                    className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] space-y-3 max-w-md animate-in fade-in"
                  >
                    <h4 className="text-xs font-bold text-[#2C2C2C]">Add Card Details</h4>
                    <div>
                      <label className="text-[11px] font-semibold text-[#6E6A61]">Card Number</label>
                      <input
                        type="text"
                        required
                        placeholder="4123 4567 8901 2345"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs font-mono text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] font-semibold text-[#6E6A61]">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          required
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs uppercase text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-[#6E6A61]">
                          Expiry (MM/YY)
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full p-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-center text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] rounded-xl text-xs font-bold cursor-pointer"
                      >
                        Save Card
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddCard(false)}
                        className="px-3 py-2 border border-[#D8D2C2] rounded-xl text-xs font-bold hover:bg-[#FAF9F6] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {userProfile.savedCards.map((c) => (
                    <div
                      key={c.id}
                      className="p-4 bg-[#242A1D] text-[#FAF9F6] border border-[#383E31] rounded-2xl space-y-3 shadow-md"
                    >
                      <div className="flex justify-between items-center">
                        <span className="uppercase text-[10px] font-black px-2 py-0.5 bg-[#2E3626] border border-[#4A543E] rounded text-[#D8D2C2]">
                          {c.brand}
                        </span>
                        <button
                          onClick={() => deletePaymentCard(c.id)}
                          className="text-[#A8A295] hover:text-[#FAF9F6] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="font-mono text-base tracking-widest text-[#D8D2C2]">
                        {c.cardNumber}
                      </div>
                      <div className="flex justify-between text-xs text-[#A8A295]">
                        <span>{c.cardHolder}</span>
                        <span>Exp: {c.expiry}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. ORDERS & TRACKING */}
          {activeTab === 'orders' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#2C2C2C]">Your Order History</h3>
                <span className="text-xs text-[#7D7971]">{orders.length} total orders</span>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#7D7971]">
                  You have not placed any orders yet.
                </div>
              ) : (
                orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#2C2C2C]">
                        <span>Order #{ord.orderNumber}</span>
                        <span className="px-2 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-[10px] font-black uppercase rounded">
                          {ord.status.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#7D7971]">
                        Placed on {ord.orderDate} • {ord.deliveryAddress.district} • Payment: {ord.paymentMethod.toUpperCase()} (
                        {ord.paymentStatus})
                      </div>
                      <div className="text-xs text-[#2C2C2C] font-semibold">
                        {ord.items.length} item(s) • Total: {formatBDT(ord.totalAmount)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedOrderForTracking(ord);
                          setActiveModal('order-tracking');
                        }}
                        className="px-3.5 py-2 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>Track Order</span>
                      </button>
                      {ord.items.length > 0 && (
                        <button
                          onClick={() => {
                            setSelectedProductForReview(ord.items[0].product);
                            setActiveModal('review');
                          }}
                          className="px-3 py-2 bg-[#FAF9F6] border border-[#E5E0D8] hover:bg-[#EDE8DF] text-[#2C2C2C] text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer"
                        >
                          <Star className="w-3.5 h-3.5" />
                          <span>Review</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* 5. WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-[#2C2C2C]">Your Saved Artisan Products</h3>
              {wishlistedProducts.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#7D7971]">
                  No items in your wishlist. Click the heart icon on any product to save it.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {wishlistedProducts.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] flex items-center justify-between gap-3"
                    >
                      <div
                        onClick={() => {
                          setSelectedProduct(p);
                          setActiveModal('product-details');
                        }}
                        className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
                      >
                        <img
                          src={p.images[0]}
                          alt=""
                          className="w-14 h-14 rounded-xl object-cover bg-white border border-[#E5E0D8]"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#2C2C2C] truncate">{p.title}</div>
                          <div className="text-xs font-black text-[#5A5A40]">
                            {formatBDT(p.price)}
                          </div>
                          <div className="text-[10px] text-[#7D7971]">{p.vendorName}</div>
                        </div>
                      </div>

                      <button
                        onClick={() => addToCart(p, 1)}
                        className="px-3 py-1.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl cursor-pointer shrink-0"
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 6. PREFERENCES */}
          {activeTab === 'preferences' && (
            <div className="space-y-5 max-w-xl">
              <div>
                <h3 className="text-xs font-bold text-[#2C2C2C]">
                  Localization & Regional Experience
                </h3>
                <p className="text-[11px] text-[#7D7971]">
                  Configure your Bangladesh language, currency, and notification channels
                </p>
              </div>

              <div className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#2C2C2C]">Platform Language</div>
                    <div className="text-[11px] text-[#7D7971]">Bengali (বাংলা) or English</div>
                  </div>
                  <select
                    value={userProfile.preferences.language}
                    onChange={(e) => updatePreferences({ language: e.target.value as any })}
                    className="p-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-bold text-[#2C2C2C]"
                  >
                    <option value="bn">বাংলা (Bengali)</option>
                    <option value="en">English</option>
                  </select>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E5E0D8]">
                  <div>
                    <div className="text-xs font-bold text-[#2C2C2C]">Default Payment Method</div>
                    <div className="text-[11px] text-[#7D7971]">Pre-selected at checkout step</div>
                  </div>
                  <select
                    value={userProfile.preferences.defaultPaymentMethod || 'bkash'}
                    onChange={(e) => updatePreferences({ defaultPaymentMethod: e.target.value as any })}
                    className="p-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-bold text-[#2C2C2C]"
                  >
                    <option value="bkash">bKash (বিকাশ)</option>
                    <option value="nagad">Nagad (নগদ)</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="cod">Cash on Delivery</option>
                  </select>
                </div>
              </div>

              <div className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] space-y-3">
                <div className="text-xs font-bold text-[#2C2C2C] flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-[#5A5A40]" />
                  <span>Notification Channels (Bangladesh Dispatch)</span>
                </div>

                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-xs text-[#2C2C2C]">SMS Delivery Updates (Bangladeshi Telcos)</span>
                  <input
                    type="checkbox"
                    checked={userProfile.preferences.smsNotifications}
                    onChange={(e) => updatePreferences({ smsNotifications: e.target.checked })}
                    className="w-4 h-4 text-[#5A5A40] rounded accent-[#5A5A40]"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-xs text-[#2C2C2C]">WhatsApp Courier Rider Tracking Link</span>
                  <input
                    type="checkbox"
                    checked={userProfile.preferences.whatsappUpdates}
                    onChange={(e) => updatePreferences({ whatsappUpdates: e.target.checked })}
                    className="w-4 h-4 text-[#5A5A40] rounded accent-[#5A5A40]"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-xs text-[#2C2C2C]">bKash / Nagad Cashback & Flash Deals</span>
                  <input
                    type="checkbox"
                    checked={userProfile.preferences.bKashCashbackAlerts}
                    onChange={(e) => updatePreferences({ bKashCashbackAlerts: e.target.checked })}
                    className="w-4 h-4 text-[#5A5A40] rounded accent-[#5A5A40]"
                  />
                </label>
              </div>

              {/* Account actions */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveModal('mongo-schema')}
                  className="px-4 py-2 bg-white border border-[#D8D2C2] hover:bg-[#EDE8DF] text-xs font-bold text-[#2C2C2C] rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  <Database className="w-3.5 h-3.5 text-[#5A5A40]" />
                  <span>Inspect MongoDB Schemas</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setActiveModal(null);
                  }}
                  className="text-xs text-[#8C3E3E] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log Out of Profile</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
