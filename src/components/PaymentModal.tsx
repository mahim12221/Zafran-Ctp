import React, { useState } from 'react';
import {
  X,
  CreditCard,
  ShieldCheck,
  Lock,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { PaymentMethod, PaymentCard } from '../types';
import { useStore } from '../context/StoreContext';

interface PaymentModalProps {
  method: PaymentMethod;
  totalAmount: number;
  onSuccess: (txnId: string, savedCardData?: PaymentCard) => void;
  onCancel: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  method,
  totalAmount,
  onSuccess,
  onCancel,
}) => {
  const { formatBDT, userProfile, addPaymentCard } = useStore();

  // MFS state (bKash / Nagad)
  const [mfsStep, setMfsStep] = useState<'phone' | 'otp' | 'pin'>('phone');
  const [mfsPhone, setMfsPhone] = useState(userProfile.phone.replace('+880', '0') || '01712345678');
  const [otp, setOtp] = useState('');
  const [pin, setPin] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Card state
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState(userProfile.name || '');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [saveCard, setSaveCard] = useState(true);
  const [selectedSavedCard, setSelectedSavedCard] = useState<string | null>(
    userProfile.savedCards.length > 0 ? userProfile.savedCards[0].id : null
  );

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Format card number with spaces
  const handleCardNumberChange = (val: string) => {
    const raw = val.replace(/\D/g, '').slice(0, 16);
    const formatted = raw.replace(/(\d{4})/g, '$1 ').trim();
    setCardNumber(formatted);
  };

  // Format expiry MM/YY
  const handleExpiryChange = (val: string) => {
    const raw = val.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 2) {
      setExpiry(`${raw.slice(0, 2)}/${raw.slice(2)}`);
    } else {
      setExpiry(raw);
    }
  };

  const handleMfsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (mfsStep === 'phone') {
      if (mfsPhone.length < 11) {
        setErrorMsg('Please enter a valid 11-digit Bangladeshi mobile number.');
        return;
      }
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setMfsStep('otp');
        setOtp('7492'); // Auto-populate demo OTP
      }, 1000);
    } else if (mfsStep === 'otp') {
      if (!otp) {
        setErrorMsg('Please enter the 4-digit verification code.');
        return;
      }
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setMfsStep('pin');
      }, 800);
    } else if (mfsStep === 'pin') {
      if (!pin || pin.length < 4) {
        setErrorMsg('Please enter your 4 or 5-digit secret PIN.');
        return;
      }
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        const txnId = `${method.toUpperCase()}${Math.floor(10000000 + Math.random() * 90000000)}`;
        onSuccess(txnId);
      }, 1500);
    }
  };

  const handleCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (selectedSavedCard) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        const txnId = `CARD${Math.floor(10000000 + Math.random() * 90000000)}`;
        onSuccess(txnId);
      }, 1200);
      return;
    }

    if (cardNumber.replace(/\s/g, '').length < 16) {
      setErrorMsg('Please enter a valid 16-digit card number.');
      return;
    }
    if (!expiry || !expiry.includes('/')) {
      setErrorMsg('Please enter a valid expiry date (MM/YY).');
      return;
    }
    if (cvv.length < 3) {
      setErrorMsg('Please enter a 3-digit CVV code.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const txnId = `CARD${Math.floor(10000000 + Math.random() * 90000000)}`;
      if (saveCard) {
        const brand = cardNumber.startsWith('4') ? 'visa' : 'mastercard';
        addPaymentCard({
          cardNumber: `•••• •••• •••• ${cardNumber.replace(/\s/g, '').slice(-4)}`,
          cardHolder: cardHolder.toUpperCase(),
          expiry,
          brand,
          isDefault: true,
        });
      }
      onSuccess(txnId);
    }, 1500);
  };

  return (
    <div
      id="payment-modal-overlay"
      className="fixed inset-0 z-60 bg-[#1E2319]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        id="payment-modal-content"
        className="bg-[#FAF9F6] rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-[#E5E0D8] animate-in fade-in zoom-in-95 text-[#2C2C2C]"
      >
        {/* bKash Header */}
        {method === 'bkash' && (
          <div className="bg-[#E2136E] text-white p-5 text-center relative">
            <button
              onClick={onCancel}
              className="absolute top-4 right-4 text-white/80 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="font-extrabold text-2xl tracking-wider">bKash Payment</div>
            <div className="text-xs text-pink-100 mt-1">Merchant: Zafran Tech & Gadgets</div>
            <div className="mt-3 text-xl font-black bg-pink-900/40 inline-block px-4 py-1 rounded-xl">
              {formatBDT(totalAmount)}
            </div>
          </div>
        )}

        {/* Nagad Header */}
        {method === 'nagad' && (
          <div className="bg-[#F7931E] text-white p-5 text-center relative">
            <button
              onClick={onCancel}
              className="absolute top-4 right-4 text-white/80 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="font-extrabold text-2xl tracking-wider">Nagad Gateway</div>
            <div className="text-xs text-amber-100 mt-1">Merchant: Zafran Tech & Gadgets</div>
            <div className="mt-3 text-xl font-black bg-amber-900/40 inline-block px-4 py-1 rounded-xl">
              {formatBDT(totalAmount)}
            </div>
          </div>
        )}

        {/* Card Header */}
        {method === 'card' && (
          <div className="bg-[#242A1D] text-[#FAF9F6] p-5 text-center relative border-b border-[#383E31]">
            <button
              onClick={onCancel}
              className="absolute top-4 right-4 text-[#FAF9F6]/80 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center justify-center gap-2 font-extrabold text-xl text-[#FAF9F6]">
              <CreditCard className="w-5 h-5 text-[#D8D2C2]" />
              <span>Secure SSL Card Gateway</span>
            </div>
            <div className="text-xs text-[#A8A295] mt-1">256-Bit Bank Level Encryption</div>
            <div className="mt-3 text-xl font-black bg-[#2E3626] text-[#FAF9F6] border border-[#4A543E] inline-block px-4 py-1 rounded-xl">
              {formatBDT(totalAmount)}
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6">
          {errorMsg && (
            <div className="p-3 mb-4 bg-rose-50 border border-rose-200 text-[#8C3E3E] text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* MFS FLOW (bKash or Nagad) */}
          {(method === 'bkash' || method === 'nagad') && (
            <form onSubmit={handleMfsSubmit} className="space-y-4">
              {mfsStep === 'phone' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                      Your {method === 'bkash' ? 'bKash' : 'Nagad'} Account Number:
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        value={mfsPhone}
                        onChange={(e) => setMfsPhone(e.target.value)}
                        placeholder="01XXXXXXXXX"
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#D8D2C2] rounded-xl text-sm font-bold tracking-wider text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                        autoFocus
                      />
                      <Smartphone className="w-4 h-4 text-[#7D7971] absolute left-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#6E6A61]">
                    <input
                      type="checkbox"
                      id="mfs-agree"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="rounded text-[#5A5A40] focus:ring-[#5A5A40] accent-[#5A5A40]"
                    />
                    <label htmlFor="mfs-agree">
                      I agree to the merchant terms and conditions
                    </label>
                  </div>
                </div>
              )}

              {mfsStep === 'otp' && (
                <div className="space-y-3 text-center">
                  <div className="text-xs text-[#6E6A61]">
                    Enter the 4-digit verification code sent to <strong>{mfsPhone}</strong>:
                  </div>
                  <input
                    type="text"
                    maxLength={4}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="••••"
                    className="w-40 mx-auto py-2 text-center text-2xl font-black tracking-widest bg-white border border-[#D8D2C2] rounded-xl text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    autoFocus
                  />
                  <p className="text-[11px] text-[#7D7971]">Demo OTP auto-filled: 7492</p>
                </div>
              )}

              {mfsStep === 'pin' && (
                <div className="space-y-3 text-center">
                  <div className="text-xs text-[#6E6A61]">
                    Enter your 5-digit {method === 'bkash' ? 'bKash' : 'Nagad'} PIN to confirm:
                  </div>
                  <input
                    type="password"
                    maxLength={5}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="•••••"
                    className="w-40 mx-auto py-2 text-center text-2xl font-black tracking-widest bg-white border border-[#D8D2C2] rounded-xl text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    autoFocus
                  />
                  <p className="text-[11px] text-[#7D7971]">Demo sandbox: Any 5 digits</p>
                </div>
              )}

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={onCancel}
                  className="flex-1 py-2.5 border border-[#D8D2C2] text-[#2C2C2C] text-xs font-bold rounded-xl hover:bg-[#F4F1EA] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex-1 py-2.5 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-md cursor-pointer ${
                    method === 'bkash' ? 'bg-[#E2136E] hover:bg-[#c20f5c]' : 'bg-[#F7931E] hover:bg-[#de7e0f]'
                  }`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                    </>
                  ) : (
                    <span>{mfsStep === 'pin' ? 'Confirm Payment' : 'Next Step'}</span>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* CARD PAYMENT FLOW */}
          {method === 'card' && (
            <form onSubmit={handleCardSubmit} className="space-y-4">
              {/* Saved Cards Selection */}
              {userProfile.savedCards.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#2C2C2C] block">
                    Select Saved Card:
                  </label>
                  <div className="space-y-1.5">
                    {userProfile.savedCards.map((c) => (
                      <label
                        key={c.id}
                        className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                          selectedSavedCard === c.id
                            ? 'bg-[#EDE8DF] border-[#5A5A40]'
                            : 'bg-[#F4F1EA] border-[#E5E0D8]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="savedCard"
                            checked={selectedSavedCard === c.id}
                            onChange={() => setSelectedSavedCard(c.id)}
                            className="accent-[#5A5A40]"
                          />
                          <div className="text-xs">
                            <div className="font-bold text-[#2C2C2C]">{c.cardNumber}</div>
                            <div className="text-[11px] text-[#7D7971]">
                              {c.cardHolder} • Exp {c.expiry}
                            </div>
                          </div>
                        </div>
                        <span className="uppercase text-[10px] font-black px-2 py-0.5 bg-[#E5E0D8] text-[#2C2C2C] rounded">
                          {c.brand}
                        </span>
                      </label>
                    ))}
                    <label
                      className={`p-3 rounded-xl border flex items-center gap-2.5 cursor-pointer text-xs font-semibold ${
                        selectedSavedCard === null
                          ? 'bg-[#EDE8DF] border-[#5A5A40] text-[#2C2C2C]'
                          : 'bg-[#F4F1EA] border-[#E5E0D8] text-[#6E6A61]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="savedCard"
                        checked={selectedSavedCard === null}
                        onChange={() => setSelectedSavedCard(null)}
                        className="accent-[#5A5A40]"
                      />
                      <span>Use a new Credit/Debit Card</span>
                    </label>
                  </div>
                </div>
              )}

              {/* New Card Fields */}
              {selectedSavedCard === null && (
                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                      Card Number:
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => handleCardNumberChange(e.target.value)}
                        placeholder="4123 4567 8901 2345"
                        maxLength={19}
                        className="w-full pl-10 pr-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-semibold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      />
                      <CreditCard className="w-4 h-4 text-[#7D7971] absolute left-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                      Cardholder Name:
                    </label>
                    <input
                      type="text"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      placeholder="NAME ON CARD"
                      className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs uppercase font-semibold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                        Expiry (MM/YY):
                      </label>
                      <input
                        type="text"
                        value={expiry}
                        onChange={(e) => handleExpiryChange(e.target.value)}
                        placeholder="MM/YY"
                        maxLength={5}
                        className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-semibold text-center text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                        CVV / CVC:
                      </label>
                      <input
                        type="password"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.slice(0, 4))}
                        placeholder="123"
                        maxLength={4}
                        className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-semibold text-center text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#6E6A61]">
                    <input
                      type="checkbox"
                      id="save-card-check"
                      checked={saveCard}
                      onChange={(e) => setSaveCard(e.target.checked)}
                      className="rounded accent-[#5A5A40]"
                    />
                    <label htmlFor="save-card-check">
                      Securely save card for faster checkout
                    </label>
                  </div>
                </div>
              )}

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={onCancel}
                  className="flex-1 py-2.5 border border-[#D8D2C2] text-[#2C2C2C] text-xs font-bold rounded-xl hover:bg-[#F4F1EA] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Authorizing...
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>Pay {formatBDT(totalAmount)}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          <div className="mt-4 pt-3 border-t border-[#E5E0D8] flex items-center justify-center gap-1.5 text-[11px] text-[#7D7971]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#5A5A40]" />
            <span>Encrypted payment processed through Bangladesh Bank standard</span>
          </div>
        </div>
      </div>
    </div>
  );
};
