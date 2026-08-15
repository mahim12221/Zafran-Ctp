import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  ArrowRight,
  Tag,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { calculateDeliveryFee } from '../data/bangladeshGeo';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    activeModal,
    setActiveModal,
    removeFromCart,
    updateCartQuantity,
    cartSubtotal,
    appliedCoupon,
    couponDiscount,
    applyCoupon,
    removeCoupon,
    formatBDT,
    userProfile,
    setSelectedProduct,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError: boolean } | null>(null);

  if (activeModal !== 'cart-drawer') return null;

  const defaultAddr = userProfile.addresses.find((a) => a.isDefault) || userProfile.addresses[0];
  const userDistrict = defaultAddr ? defaultAddr.district : 'Dhaka';
  const deliveryInfo = calculateDeliveryFee(userDistrict);
  const deliveryFee = cart.length > 0 ? deliveryInfo.fee : 0;
  const grandTotal = Math.max(0, cartSubtotal + deliveryFee - couponDiscount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      setCouponMessage({ text: res.message, isError: false });
      setCouponInput('');
    } else {
      setCouponMessage({ text: res.message, isError: true });
    }
  };

  return (
    <div
      id="cart-drawer-overlay"
      className="fixed inset-0 z-50 bg-[#1E2319]/60 backdrop-blur-xs flex justify-end"
      onClick={() => setActiveModal(null)}
    >
      <div
        id="cart-drawer-content"
        className="bg-[#FAF9F6] w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-[#E5E0D8] animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-[#E5E0D8] flex items-center justify-between bg-[#F4F1EA]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] flex items-center justify-center">
              <ShoppingCart className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#2C2C2C]">Your Shopping Cart</h2>
              <p className="text-xs text-[#7D7971]">{cart.length} unique item(s) selected</p>
            </div>
          </div>
          <button
            id="btn-close-cart-drawer"
            onClick={() => setActiveModal(null)}
            className="p-2 text-[#7D7971] hover:text-[#2C2C2C] hover:bg-[#EDE8DF] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F4F1EA] flex items-center justify-center text-[#7D7971]">
                <ShoppingCart className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#2C2C2C]">Your cart is empty</h3>
                <p className="text-xs text-[#7D7971] mt-1 max-w-xs">
                  Browse through authentic Jamdani sarees, Sundarbans raw honey, gadgets and more!
                </p>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Explore Products (কেনাকাটা শুরু করুন)
              </button>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="p-3 bg-white rounded-2xl border border-[#E5E0D8] flex gap-3 relative group shadow-xs"
                >
                  {/* Thumbnail */}
                  <div
                    onClick={() => {
                      setSelectedProduct(item.product);
                      setActiveModal('product-details');
                    }}
                    className="w-20 h-20 rounded-xl bg-[#F4F1EA] overflow-hidden shrink-0 cursor-pointer"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-semibold text-[#7D7971] uppercase">
                        {item.product.vendorName}
                      </div>
                      <h4
                        onClick={() => {
                          setSelectedProduct(item.product);
                          setActiveModal('product-details');
                        }}
                        className="text-xs font-bold text-[#2C2C2C] line-clamp-1 hover:text-[#5A5A40] cursor-pointer"
                      >
                        {item.product.title}
                      </h4>
                      <div className="text-xs font-black text-[#2C2C2C] mt-1">
                        {formatBDT(item.product.price)}
                      </div>
                    </div>

                    {/* Steppers & Remove */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#D8D2C2] rounded-lg overflow-hidden bg-white">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 text-[#2C2C2C] hover:bg-[#F4F1EA] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 font-bold text-xs text-[#2C2C2C]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 text-[#2C2C2C] hover:bg-[#F4F1EA] cursor-pointer"
                          disabled={item.quantity >= item.product.stock}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-extrabold text-[#2C2C2C] block">
                          {formatBDT(item.product.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-[11px] text-[#8C3E3E] hover:text-red-700 flex items-center gap-0.5 mt-0.5 ml-auto cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Coupon Code Box */}
              <div className="p-3.5 bg-white rounded-2xl border border-[#E5E0D8] space-y-2 shadow-xs">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#2C2C2C] flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#5A5A40]" /> Have a Coupon?
                  </span>
                  <span className="text-[11px] text-[#5A5A40] font-medium">
                    Try <strong>BDMARKET10</strong> or <strong>EIDMUBARAK</strong>
                  </span>
                </div>

                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-2 bg-[#EDE8DF] border border-[#D8D2C2] rounded-xl text-xs">
                    <span className="font-bold text-[#5A5A40] flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#5A5A40]" /> Coupon &quot;{appliedCoupon}&quot; Applied!
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-[11px] text-[#8C3E3E] hover:underline font-bold cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. BDMARKET10"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-[#FAF9F6] border border-[#D8D2C2] rounded-xl text-xs uppercase font-medium focus:outline-hidden focus:ring-1 focus:ring-[#5A5A40] text-[#2C2C2C]"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-[#2C2C2C] hover:bg-[#1E2319] text-[#FAF9F6] text-xs font-bold rounded-xl transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {couponMessage && (
                  <p
                    className={`text-[11px] ${
                      couponMessage.isError ? 'text-[#8C3E3E]' : 'text-[#5A5A40]'
                    }`}
                  >
                    {couponMessage.text}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer & Checkout Action */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#E5E0D8] bg-[#F4F1EA] space-y-3">
            {/* Breakdown */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#6E6A61]">
                <span>Subtotal</span>
                <span className="font-bold text-[#2C2C2C]">{formatBDT(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6E6A61]">
                <span>Delivery Fee ({userDistrict})</span>
                <span className="font-bold text-[#2C2C2C]">{formatBDT(deliveryFee)}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-[#5A5A40] font-semibold">
                  <span>Coupon Discount</span>
                  <span>-{formatBDT(couponDiscount)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-[#E5E0D8] flex justify-between items-baseline text-sm font-extrabold text-[#2C2C2C]">
                <span>Estimated Total:</span>
                <span className="text-lg font-black text-[#5A5A40]">
                  {formatBDT(grandTotal)}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              id="btn-proceed-to-checkout"
              onClick={() => setActiveModal('checkout')}
              className="w-full py-3.5 px-4 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] font-extrabold text-sm rounded-2xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
            >
              <span>Proceed to Checkout (চেকআউট করুন)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#7D7971]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#5A5A40]" />
              <span>Cash on Delivery, bKash, Nagad & Cards accepted</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
