import React, { useState } from 'react';
import {
  X,
  User,
  Lock,
  Mail,
  Phone,
  MapPin,
  Check,
  ShieldCheck,
  UserCheck,
  Store,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  Globe,
  Award
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BANGLADESH_DIVISIONS } from '../data/bangladeshGeo';
import { UserRole } from '../types';

export const AuthModal: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    users,
    userProfile,
    isAuthenticated,
    login,
    register,
    switchUser,
    logout
  } = useStore();

  const [authMode, setAuthMode] = useState<'login' | 'register' | 'switch'>('login');
  const [showPassword, setShowPassword] = useState(false);

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginSuccess, setLoginSuccess] = useState('');

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('+8801');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('customer');
  const [regGender, setRegGender] = useState<'male' | 'female' | 'other' | 'prefer_not_to_say'>('prefer_not_to_say');
  const [regDivision, setRegDivision] = useState('Dhaka');
  const [regDistrict, setRegDistrict] = useState('Dhaka');
  const [regUpazila, setRegUpazila] = useState('Mirpur');
  const [regStreet, setRegStreet] = useState('');
  const [regLanguage, setRegLanguage] = useState<'bn' | 'en'>('bn');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');

  if (activeModal !== 'auth-modal') return null;

  // Handle Division change to update District and Upazila
  const handleDivisionChange = (divName: string) => {
    setRegDivision(divName);
    const div = BANGLADESH_DIVISIONS.find((d) => d.name === divName);
    if (div && div.districts.length > 0) {
      setRegDistrict(div.districts[0].name);
      if (div.districts[0].upazilas.length > 0) {
        setRegUpazila(div.districts[0].upazilas[0]);
      }
    }
  };

  const handleDistrictChange = (distName: string) => {
    setRegDistrict(distName);
    const currentDiv = BANGLADESH_DIVISIONS.find((d) => d.name === regDivision);
    const currentDist = currentDiv?.districts.find((dist) => dist.name === distName);
    if (currentDist && currentDist.upazilas.length > 0) {
      setRegUpazila(currentDist.upazilas[0]);
    }
  };

  const selectedDivData = BANGLADESH_DIVISIONS.find((d) => d.name === regDivision);
  const selectedDistData = selectedDivData?.districts.find((d) => d.name === regDistrict);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginSuccess('');

    if (!loginIdentifier) {
      setLoginError('Please enter your email or mobile number.');
      return;
    }

    const result = login(loginIdentifier, loginPassword);
    if (result.success) {
      setLoginSuccess(result.message);
      setTimeout(() => {
        setActiveModal(null);
      }, 1000);
    } else {
      setLoginError(result.message);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess('');

    if (!regName.trim()) {
      setRegError('Full Name is required.');
      return;
    }
    if (!regEmail.trim() || !regEmail.includes('@')) {
      setRegError('Please provide a valid email address.');
      return;
    }
    if (!regPhone.trim() || regPhone.length < 11) {
      setRegError('Please provide a valid Bangladesh mobile number (e.g. +88017XXXXXXXX).');
      return;
    }

    const result = register({
      name: regName,
      email: regEmail,
      phone: regPhone,
      password: regPassword,
      role: regRole,
      gender: regGender,
      division: regDivision,
      district: regDistrict,
      upazila: regUpazila,
      streetAddress: regStreet || 'Holding 12, Main Road',
      language: regLanguage,
    });

    if (result.success) {
      setRegSuccess(result.message);
      setTimeout(() => {
        setActiveModal(null);
      }, 1200);
    } else {
      setRegError(result.message);
    }
  };

  return (
    <div
      id="auth-modal-overlay"
      className="fixed inset-0 z-50 bg-[#1E2319]/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      onClick={() => setActiveModal(null)}
    >
      <div
        id="auth-modal-card"
        className="bg-[#FAF9F6] rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E5E0D8] relative animate-in fade-in zoom-in-95 text-[#2C2C2C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Natural Tones */}
        <div className="p-5 sm:p-6 border-b border-[#E5E0D8] bg-[#F4F1EA] rounded-t-3xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#5A5A40] text-[#FAF9F6] flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#2C2C2C]">
                {authMode === 'login' && 'Marketplace Login'}
                {authMode === 'register' && 'Create Free Account'}
                {authMode === 'switch' && 'Switch Demo Accounts'}
              </h2>
              <p className="text-xs text-[#7D7971]">
                {authMode === 'login' && 'Sign in to access your orders, cart, and addresses'}
                {authMode === 'register' && 'Join Zafran with Bangladesh geo-preferences'}
                {authMode === 'switch' && 'Test customer, tech vendor, and admin roles instantly'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveModal(null)}
            className="p-2 text-[#7D7971] hover:text-[#2C2C2C] hover:bg-[#EDE8DF] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switchers */}
        <div className="px-5 pt-4 border-b border-[#E5E0D8] flex items-center gap-2">
          <button
            onClick={() => {
              setAuthMode('login');
              setLoginError('');
              setLoginSuccess('');
            }}
            className={`pb-3 px-3 text-xs font-bold transition-colors relative cursor-pointer ${
              authMode === 'login'
                ? 'text-[#2C2C2C] border-b-2 border-[#5A5A40]'
                : 'text-[#7D7971] hover:text-[#2C2C2C]'
            }`}
          >
            Log In
          </button>
          <button
            onClick={() => {
              setAuthMode('register');
              setRegError('');
              setRegSuccess('');
            }}
            className={`pb-3 px-3 text-xs font-bold transition-colors relative cursor-pointer ${
              authMode === 'register'
                ? 'text-[#2C2C2C] border-b-2 border-[#5A5A40]'
                : 'text-[#7D7971] hover:text-[#2C2C2C]'
            }`}
          >
            Register
          </button>
          <button
            onClick={() => setAuthMode('switch')}
            className={`pb-3 px-3 text-xs font-bold transition-colors relative cursor-pointer ${
              authMode === 'switch'
                ? 'text-[#2C2C2C] border-b-2 border-[#5A5A40]'
                : 'text-[#7D7971] hover:text-[#2C2C2C]'
            }`}
          >
            Switch Account ({users.length})
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* 1. LOGIN FORM */}
          {authMode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {loginSuccess && (
                <div className="p-3.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-xs font-bold rounded-2xl flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#5A5A40]" /> {loginSuccess}
                </div>
              )}
              {loginError && (
                <div className="p-3.5 bg-[#FBF0EE] text-[#8C3E3E] border border-[#F0D1CC] text-xs font-bold rounded-2xl">
                  {loginError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] mb-1.5">
                  Email or Mobile Number
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="sadia.rahman@example.com or 01712345678"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none placeholder-[#A8A295]"
                  />
                  <Mail className="w-4 h-4 text-[#7D7971] absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-[#2C2C2C]">Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginIdentifier('sadia.rahman@example.com');
                      setLoginPassword('password123');
                    }}
                    className="text-[11px] text-[#5A5A40] hover:underline font-semibold cursor-pointer"
                  >
                    Fill Demo Credentials
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full pl-9 pr-10 py-2.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                  <Lock className="w-4 h-4 text-[#7D7971] absolute left-3 top-3" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-[#7D7971] hover:text-[#2C2C2C]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Sign In to Zafran</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Quick One-Click Role Logins */}
              <div className="pt-3 border-t border-[#E5E0D8]">
                <p className="text-[11px] font-bold text-[#7D7971] mb-2 uppercase tracking-wider">
                  Quick One-Click Demo Logins
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {users.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        switchUser(u.id);
                        setLoginSuccess(`Signed in as ${u.name} (${u.role})`);
                        setTimeout(() => setActiveModal(null), 800);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        userProfile.id === u.id
                          ? 'bg-[#242A1D] text-[#FAF9F6] border-[#242A1D]'
                          : 'bg-[#F4F1EA] text-[#2C2C2C] border-[#E5E0D8] hover:bg-[#EDE8DF]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded bg-black/10">
                          {u.role}
                        </span>
                      </div>
                      <div className="text-xs font-bold truncate mt-1">{u.name.split(' ')[0]}</div>
                      <div className="text-[10px] opacity-75 truncate">{u.division}</div>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}

          {/* 2. REGISTER FORM */}
          {authMode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              {regSuccess && (
                <div className="p-3.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-xs font-bold rounded-2xl flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#5A5A40]" /> {regSuccess}
                </div>
              )}
              {regError && (
                <div className="p-3.5 bg-[#FBF0EE] text-[#8C3E3E] border border-[#F0D1CC] text-xs font-bold rounded-2xl">
                  {regError}
                </div>
              )}

              {/* Reward points promotion banner */}
              <div className="p-3 bg-[#F4F1EA] border border-[#D8D2C2] rounded-2xl flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#5A5A40] text-[#FAF9F6] flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="text-xs text-[#2C2C2C]">
                  <span className="font-bold">100 Welcome Points</span> will be credited to your wallet for gadget & tech purchases upon registration!
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aklima Begum"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Mobile Number (+880) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+8801712345678"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-medium text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Create secure password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>
              </div>

              {/* Bangladesh Address Selector */}
              <div className="p-3 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#2C2C2C]">
                  <MapPin className="w-3.5 h-3.5 text-[#5A5A40]" />
                  <span>Primary Location (Bangladesh)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-[#6E6A61]">Division</label>
                    <select
                      value={regDivision}
                      onChange={(e) => handleDivisionChange(e.target.value)}
                      className="w-full p-2 bg-white border border-[#D8D2C2] rounded-lg text-xs font-semibold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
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
                      value={regDistrict}
                      onChange={(e) => handleDistrictChange(e.target.value)}
                      className="w-full p-2 bg-white border border-[#D8D2C2] rounded-lg text-xs font-semibold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    >
                      {selectedDivData?.districts.map((dist) => (
                        <option key={dist.name} value={dist.name}>
                          {dist.name} ({dist.nameBn})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-[#6E6A61]">Upazila / Thana</label>
                    <select
                      value={regUpazila}
                      onChange={(e) => setRegUpazila(e.target.value)}
                      className="w-full p-2 bg-white border border-[#D8D2C2] rounded-lg text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    >
                      {selectedDistData?.upazilas.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-[#6E6A61]">
                    Street / House / Road Address
                  </label>
                  <input
                    type="text"
                    placeholder="House 14, Road 5, Block C"
                    value={regStreet}
                    onChange={(e) => setRegStreet(e.target.value)}
                    className="w-full p-2 bg-white border border-[#D8D2C2] rounded-lg text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>
              </div>

              {/* Preferences */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Preferred Language
                  </label>
                  <select
                    value={regLanguage}
                    onChange={(e) => setRegLanguage(e.target.value as 'bn' | 'en')}
                    className="w-full p-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  >
                    <option value="bn">বাংলা (Bengali)</option>
                    <option value="en">English (Global)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Account Type
                  </label>
                  <select
                    value={regRole}
                    onChange={(e) => setRegRole(e.target.value as UserRole)}
                    className="w-full p-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  >
                    <option value="customer">Customer / Buyer</option>
                    <option value="vendor">Artisan Vendor / Seller</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Complete Registration & Claim 100 Points</span>
                </button>
              </div>
            </form>
          )}

          {/* 3. SWITCH ACCOUNTS VIEW */}
          {authMode === 'switch' && (
            <div className="space-y-3">
              <div className="text-xs text-[#7D7971]">
                Select any user profile below to preview the platform from their perspective:
              </div>

              <div className="space-y-2">
                {users.map((u) => {
                  const isCurrent = userProfile.id === u.id;
                  return (
                    <div
                      key={u.id}
                      onClick={() => {
                        switchUser(u.id);
                        setTimeout(() => setActiveModal(null), 300);
                      }}
                      className={`p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                        isCurrent
                          ? 'bg-[#242A1D] text-[#FAF9F6] border-[#242A1D] shadow-md'
                          : 'bg-[#F4F1EA] text-[#2C2C2C] border-[#E5E0D8] hover:border-[#5A5A40]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            u.avatarUrl ||
                            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
                          }
                          alt=""
                          className="w-11 h-11 rounded-xl object-cover border border-[#D8D2C2]"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold">{u.name}</span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                                isCurrent
                                  ? 'bg-white/20 text-white'
                                  : 'bg-[#EDE8DF] text-[#5A5A40]'
                              }`}
                            >
                              {u.role}
                            </span>
                          </div>
                          <div
                            className={`text-[11px] mt-0.5 ${
                              isCurrent ? 'text-[#D8D2C2]' : 'text-[#7D7971]'
                            }`}
                          >
                            {u.email} • {u.division || 'Dhaka'}, Bangladesh
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div
                          className={`text-xs font-bold ${
                            isCurrent ? 'text-[#FAF9F6]' : 'text-[#5A5A40]'
                          }`}
                        >
                          {u.loyaltyPoints || 0} pts
                        </div>
                        {isCurrent ? (
                          <span className="text-[10px] font-bold text-[#A8D5BA] flex items-center gap-1">
                            <Check className="w-3 h-3" /> Active
                          </span>
                        ) : (
                          <span className="text-[10px] text-[#7D7971]">Click to switch</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex justify-between items-center">
                <button
                  onClick={() => setAuthMode('register')}
                  className="text-xs text-[#5A5A40] hover:underline font-bold cursor-pointer"
                >
                  + Register Another Account
                </button>
                {isAuthenticated && (
                  <button
                    onClick={() => {
                      logout();
                      setActiveModal(null);
                    }}
                    className="text-xs text-[#8C3E3E] hover:underline font-bold cursor-pointer"
                  >
                    Log Out
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
