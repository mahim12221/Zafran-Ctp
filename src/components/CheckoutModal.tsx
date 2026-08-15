import React, { useState } from 'react';
import {
  X,
  MapPin,
  Truck,
  CreditCard,
  Banknote,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Navigation,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStore } from '../context/StoreContext';
import { BANGLADESH_DIVISIONS, calculateDeliveryFee } from '../data/bangladeshGeo';
import { PaymentMethod, UserAddress } from '../types';
import { PaymentModal } from './PaymentModal';

export const CheckoutModal: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    couponDiscount,
    activeModal,
    setActiveModal,
    formatBDT,
    userProfile,
    addAddress,
    placeOrder,
    setSelectedOrderForTracking,
  } = useStore();

  // Address Form State
  const defaultAddr = userProfile.addresses.find((a) => a.isDefault) || userProfile.addresses[0];
  const [selectedSavedAddrId, setSelectedSavedAddrId] = useState<string | null>(
    defaultAddr ? defaultAddr.id : null
  );

  const [division, setDivision] = useState(defaultAddr?.division || 'Dhaka');
  const [district, setDistrict] = useState(defaultAddr?.district || 'Dhaka');
  const [upazila, setUpazila] = useState(defaultAddr?.upazila || 'Mirpur');
  const [streetAddress, setStreetAddress] = useState(
    defaultAddr?.streetAddress || 'House 12, Road 4, Sector 7'
  );
  const [landmark, setLandmark] = useState(defaultAddr?.landmark || '');
  const [receiverName, setReceiverName] = useState(defaultAddr?.receiverName || userProfile.name);
  const [phone, setPhone] = useState(defaultAddr?.phone || userProfile.phone);
  const [saveToProfile, setSaveToProfile] = useState(true);
  const [deliveryNotes, setDeliveryNotes] = useState('');

  // Payment Method Selection
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [showPaymentGatewayModal, setShowPaymentGatewayModal] = useState(false);
  const [locatingGps, setLocatingGps] = useState(false);

  if (activeModal !== 'checkout') return null;

  // Selected Division Data
  const currentDivisionData = BANGLADESH_DIVISIONS.find((d) => d.name === division) || BANGLADESH_DIVISIONS[0];
  const availableDistricts = currentDivisionData.districts;
  const currentDistrictData = availableDistricts.find((d) => d.name === district) || availableDistricts[0];
  const availableUpazilas = currentDistrictData?.upazilas || [];

  // Delivery Fee Calculation
  const deliveryInfo = calculateDeliveryFee(district);
  const totalAmount = Math.max(0, cartSubtotal + deliveryInfo.fee - couponDiscount);

  // Switch Saved Address
  const handleSelectSavedAddress = (addr: UserAddress) => {
    setSelectedSavedAddrId(addr.id);
    setDivision(addr.division);
    setDistrict(addr.district);
    setUpazila(addr.upazila);
    setStreetAddress(addr.streetAddress);
    setLandmark(addr.landmark || '');
    setReceiverName(addr.receiverName);
    setPhone(addr.phone);
  };

  // GPS Auto-detect
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    setLocatingGps(true);
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocatingGps(false);
        setDivision('Dhaka');
        setDistrict('Dhaka');
        setUpazila('Mirpur');
        setStreetAddress('Detected GPS Location: Sector 11, Mirpur, Dhaka');
      },
      () => {
        setLocatingGps(false);
        alert('Could not retrieve GPS location. Please choose Division & District manually.');
      }
    );
  };

  const handleDivisionChange = (newDiv: string) => {
    setDivision(newDiv);
    setSelectedSavedAddrId(null);
    const divObj = BANGLADESH_DIVISIONS.find((d) => d.name === newDiv);
    if (divObj && divObj.districts.length > 0) {
      const firstDist = divObj.districts[0];
      setDistrict(firstDist.name);
      setUpazila(firstDist.upazilas[0] || '');
    }
  };

  const handleDistrictChange = (newDist: string) => {
    setDistrict(newDist);
    setSelectedSavedAddrId(null);
    const distObj = availableDistricts.find((d) => d.name === newDist);
    if (distObj && distObj.upazilas.length > 0) {
      setUpazila(distObj.upazilas[0]);
    }
  };

  const triggerOrderConfirmation = (txnId?: string) => {
    const addressToUse: UserAddress = {
      id: selectedSavedAddrId || `addr_${Date.now()}`,
      title: 'Delivery Address',
      receiverName,
      phone,
      division,
      district,
      upazila,
      streetAddress,
      landmark,
      isDefault: false,
    };

    if (saveToProfile && !selectedSavedAddrId) {
      addAddress(addressToUse);
    }

    const createdOrder = placeOrder({
      address: addressToUse,
      paymentMethod,
      transactionId: txnId,
      notes: deliveryNotes,
    });

    // Fire celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#059669', '#10B981', '#F59E0B', '#3B82F6'],
      });
    } catch {
      // safe fallback
    }

    setSelectedOrderForTracking(createdOrder);
    setActiveModal('order-tracking');
  };

  const handleFinalOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiverName || !phone || !streetAddress || !division || !district) {
      alert('Please fill out all required address fields.');
      return;
    }

    if (paymentMethod === 'cod') {
      triggerOrderConfirmation();
    } else {
      setShowPaymentGatewayModal(true);
    }
  };

  return (
    <>
      <div
        id="checkout-modal-overlay"
        className="fixed inset-0 z-50 bg-[#1E2319]/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
        onClick={() => setActiveModal(null)}
      >
        <div
          id="checkout-modal-content"
          className="bg-[#FAF9F6] rounded-3xl max-w-3xl w-full max-h-[94vh] overflow-y-auto shadow-2xl border border-[#E5E0D8] relative animate-in fade-in zoom-in-95 text-[#2C2C2C]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-[#E5E0D8] flex items-center justify-between bg-[#F4F1EA]">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl text-[#2C2C2C]">
                  Secure Checkout
                </span>
                <span className="text-[10px] font-bold uppercase bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] px-2 py-0.5 rounded-full">
                  Bangladesh Nationwide
                </span>
              </div>
              <p className="text-xs text-[#7D7971] mt-0.5">
                Complete shipping address and choose payment method
              </p>
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="p-2 text-[#7D7971] hover:text-[#2C2C2C] hover:bg-[#EDE8DF] rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleFinalOrderSubmit} className="p-4 sm:p-6 space-y-6">
            {/* Step 1: Bangladesh Address Panel */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-black text-[#2C2C2C]">
                  <div className="w-6 h-6 rounded-full bg-[#5A5A40] text-[#FAF9F6] flex items-center justify-center text-xs">
                    1
                  </div>
                  <span>Delivery Address (বাংলাদেশ ডেলিভারি ঠিকানা)</span>
                </div>

                <button
                  type="button"
                  onClick={handleDetectLocation}
                  disabled={locatingGps}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#5A5A40] hover:text-[#383E31] bg-[#EDE8DF] hover:bg-[#E2DCD0] px-2.5 py-1 rounded-xl border border-[#D8D2C2] transition-colors cursor-pointer"
                >
                  <Navigation className={`w-3.5 h-3.5 ${locatingGps ? 'animate-spin' : ''}`} />
                  <span>{locatingGps ? 'Detecting...' : 'Use Current GPS'}</span>
                </button>
              </div>

              {/* Saved Addresses Quick Pick */}
              {userProfile.addresses.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {userProfile.addresses.map((a) => (
                    <div
                      key={a.id}
                      onClick={() => handleSelectSavedAddress(a)}
                      className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                        selectedSavedAddrId === a.id
                          ? 'bg-[#EDE8DF] border-[#5A5A40] ring-1 ring-[#5A5A40]'
                          : 'bg-white hover:bg-[#F4F1EA] border-[#E5E0D8]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-[#2C2C2C]">
                        <span>{a.title}</span>
                        {a.isDefault && (
                          <span className="text-[10px] bg-[#E5E0D8] text-[#5A5A40] px-1.5 py-0.5 rounded">
                            Default
                          </span>
                        )}
                      </div>
                      <div className="text-[#6E6A61] truncate mt-0.5">{a.streetAddress}</div>
                      <div className="text-[11px] text-[#7D7971] font-medium">
                        {a.district}, {a.division} • {a.phone}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Address Form Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Receiver Full Name <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={receiverName}
                    onChange={(e) => setReceiverName(e.target.value)}
                    placeholder="e.g. Sadia Rahman"
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Mobile Phone Number <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-medium text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40]"
                  />
                </div>

                {/* Division Cascading */}
                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Division (বিভাগ) <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <select
                    value={division}
                    onChange={(e) => handleDivisionChange(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-semibold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40]"
                  >
                    {BANGLADESH_DIVISIONS.map((d) => (
                      <option key={d.name} value={d.name}>
                        {d.name} ({d.nameBn})
                      </option>
                    ))}
                  </select>
                </div>

                {/* District Cascading */}
                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    District (জেলা) <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <select
                    value={district}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-semibold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40]"
                  >
                    {availableDistricts.map((dist) => (
                      <option key={dist.name} value={dist.name}>
                        {dist.name} ({dist.nameBn})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Upazila / Thana Cascading */}
                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Upazila / Thana / Area (থানা/উপজেলা) <span className="text-[#8C3E3E]">*</span>
                  </label>
                  {availableUpazilas.length > 0 ? (
                    <select
                      value={upazila}
                      onChange={(e) => setUpazila(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40]"
                    >
                      {availableUpazilas.map((up) => (
                        <option key={up} value={up}>
                          {up}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      required
                      value={upazila}
                      onChange={(e) => setUpazila(e.target.value)}
                      placeholder="e.g. Sadar / Thana Name"
                      className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40]"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Nearby Landmark / Metro Station (ঐচ্ছিক)
                  </label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="e.g. Near Mirpur 12 Metro Station"
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40]"
                  />
                </div>

                {/* Full Street Address */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Detailed House / Road / Flat Address <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="House number, Flat/Apartment #, Road name, Block/Sector"
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40]"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="chk-save-addr"
                    checked={saveToProfile}
                    onChange={(e) => setSaveToProfile(e.target.checked)}
                    className="rounded text-[#5A5A40] focus:ring-[#5A5A40]"
                  />
                  <label htmlFor="chk-save-addr" className="text-xs text-[#6E6A61] cursor-pointer">
                    Save this address to my registered user profile
                  </label>
                </div>
              </div>
            </div>

            {/* Step 2: Payment Gateway Selection */}
            <div className="space-y-3 pt-4 border-t border-[#E5E0D8]">
              <div className="flex items-center gap-2 text-sm font-black text-[#2C2C2C]">
                <div className="w-6 h-6 rounded-full bg-[#5A5A40] text-[#FAF9F6] flex items-center justify-center text-xs">
                  2
                </div>
                <span>Select Payment Gateway (পেমেন্ট মাধ্যম)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Cash on Delivery */}
                <label
                  className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
                    paymentMethod === 'cod'
                      ? 'bg-[#EDE8DF]/90 border-[#5A5A40] ring-1 ring-[#5A5A40]'
                      : 'bg-white hover:bg-[#F4F1EA] border-[#E5E0D8]'
                  }`}
                >
                  <input
                    type="radio"
                    name="payMethod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="text-[#5A5A40] mt-0.5"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 font-extrabold text-xs text-[#2C2C2C]">
                      <Banknote className="w-4 h-4 text-[#5A5A40]" />
                      <span>Cash on Delivery (ক্যাশ অন ডেলিভারি)</span>
                    </div>
                    <p className="text-[11px] text-[#7D7971]">
                      Pay cash to delivery rider upon receiving parcel at your doorstep. No prepayment required!
                    </p>
                    <span className="inline-block px-1.5 py-0.5 bg-[#E5ECE3] text-[#3E523A] text-[10px] font-bold rounded">
                      Most Popular
                    </span>
                  </div>
                </label>

                {/* bKash */}
                <label
                  className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
                    paymentMethod === 'bkash'
                      ? 'bg-pink-50/80 border-[#E2136E] ring-1 ring-[#E2136E]'
                      : 'bg-white hover:bg-[#F4F1EA] border-[#E5E0D8]'
                  }`}
                >
                  <input
                    type="radio"
                    name="payMethod"
                    checked={paymentMethod === 'bkash'}
                    onChange={() => setPaymentMethod('bkash')}
                    className="text-[#E2136E] mt-0.5"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 font-extrabold text-xs text-[#E2136E]">
                      <Smartphone className="w-4 h-4" />
                      <span>bKash Online Payment (বিকাশ)</span>
                    </div>
                    <p className="text-[11px] text-[#7D7971]">
                      Instant direct checkout with bKash digital wallet & official OTP verification.
                    </p>
                    <span className="inline-block px-1.5 py-0.5 bg-pink-100 text-[#E2136E] text-[10px] font-bold rounded">
                      Instant Confirmation
                    </span>
                  </div>
                </label>

                {/* Nagad */}
                <label
                  className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
                    paymentMethod === 'nagad'
                      ? 'bg-amber-50/80 border-[#F7931E] ring-1 ring-[#F7931E]'
                      : 'bg-white hover:bg-[#F4F1EA] border-[#E5E0D8]'
                  }`}
                >
                  <input
                    type="radio"
                    name="payMethod"
                    checked={paymentMethod === 'nagad'}
                    onChange={() => setPaymentMethod('nagad')}
                    className="text-[#F7931E] mt-0.5"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 font-extrabold text-xs text-[#F7931E]">
                      <Smartphone className="w-4 h-4" />
                      <span>Nagad Direct Payment (নগদ)</span>
                    </div>
                    <p className="text-[11px] text-[#7D7971]">
                      Postal digital bank payment with zero merchant extra charge.
                    </p>
                  </div>
                </label>

                {/* Credit / Debit Card */}
                <label
                  className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
                    paymentMethod === 'card'
                      ? 'bg-[#EDE8DF]/90 border-[#5A5A40] ring-1 ring-[#5A5A40]'
                      : 'bg-white hover:bg-[#F4F1EA] border-[#E5E0D8]'
                  }`}
                >
                  <input
                    type="radio"
                    name="payMethod"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="text-[#5A5A40] mt-0.5"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 font-extrabold text-xs text-[#2C2C2C]">
                      <CreditCard className="w-4 h-4 text-[#5A5A40]" />
                      <span>Debit / Credit Card (ভিসা / মাস্টারকার্ড)</span>
                    </div>
                    <p className="text-[11px] text-[#7D7971]">
                      Visa, Mastercard, Amex supported with 3D Secure bank OTP.
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Step 3: Summary Breakdown & Order Placement */}
            <div className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#6E6A61]">
                  <span>Ordered Items ({cart.length} product varieties):</span>
                  <span className="font-bold text-[#2C2C2C]">{formatBDT(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#6E6A61]">
                  <span>
                    Delivery Charge ({district} - {deliveryInfo.estimatedDays}):
                  </span>
                  <span className="font-bold text-[#2C2C2C]">{formatBDT(deliveryInfo.fee)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-[#5A5A40] font-semibold">
                    <span>Coupon Discount:</span>
                    <span>-{formatBDT(couponDiscount)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#D8D2C2] flex justify-between items-baseline text-sm font-extrabold text-[#2C2C2C]">
                  <span>Grand Total Payable:</span>
                  <span className="text-xl font-black text-[#5A5A40]">
                    {formatBDT(totalAmount)}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#6E6A61] mb-1">
                  Delivery Instruction / Special Notes (ঐচ্ছিক):
                </label>
                <input
                  type="text"
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder="e.g. Call before coming, leave at reception"
                  className="w-full px-3 py-1.5 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C]"
                />
              </div>

              {/* Submit CTA */}
              <button
                id="btn-confirm-order-submit"
                type="submit"
                className="w-full py-3.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] font-extrabold text-sm rounded-2xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
              >
                {paymentMethod === 'cod' ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Place Cash on Delivery Order ({formatBDT(totalAmount)})</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Proceed to {paymentMethod.toUpperCase()} Payment ({formatBDT(totalAmount)})</span>
                  </>
                )}
              </button>

              <div className="text-center text-[11px] text-[#7D7971] flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#5A5A40]" />
                <span>By placing order, you agree to Zafran terms of service & warranty policy</span>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Payment Gateway Modal (for bKash, Nagad, Card) */}
      {showPaymentGatewayModal && (
        <PaymentModal
          method={paymentMethod}
          totalAmount={totalAmount}
          onSuccess={(txnId) => {
            setShowPaymentGatewayModal(false);
            triggerOrderConfirmation(txnId);
          }}
          onCancel={() => setShowPaymentGatewayModal(false)}
        />
      )}
    </>
  );
};
