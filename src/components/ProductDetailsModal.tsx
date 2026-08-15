import React, { useState } from 'react';
import {
  X,
  Star,
  ShoppingCart,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Store,
  MapPin,
  Heart,
  Plus,
  Minus,
  CheckCircle2,
  MessageSquarePlus,
  ThumbsUp,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { calculateDeliveryFee } from '../data/bangladeshGeo';

export const ProductDetailsModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    setActiveModal,
    formatBDT,
    addToCart,
    wishlist,
    toggleWishlist,
    getProductReviews,
    markReviewHelpful,
    setSelectedProductForReview,
    userProfile,
  } = useStore();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews' | 'vendor'>('specs');
  const [addedToast, setAddedToast] = useState(false);

  if (!selectedProduct) return null;

  const reviews = getProductReviews(selectedProduct.id);
  const isWishlisted = wishlist.includes(selectedProduct.id);
  const defaultAddress = userProfile.addresses.find((a) => a.isDefault) || userProfile.addresses[0];
  const userDistrict = defaultAddress ? defaultAddress.district : 'Dhaka';
  const deliveryInfo = calculateDeliveryFee(userDistrict);

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, quantity);
    setSelectedProduct(null);
    setActiveModal('checkout');
  };

  const handleOpenReviewModal = () => {
    setSelectedProductForReview(selectedProduct);
    setActiveModal('review');
  };

  // Rating breakdown calculation
  const totalReviews = reviews.length;
  const ratingCounts = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((r) => Math.floor(r.rating) === stars).length,
    percentage: totalReviews > 0 ? (reviews.filter((r) => Math.floor(r.rating) === stars).length / totalReviews) * 100 : 0,
  }));

  return (
    <div
      id="product-details-modal-overlay"
      className="fixed inset-0 z-50 bg-[#1E2319]/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      onClick={() => setSelectedProduct(null)}
    >
      <div
        id="product-details-modal-content"
        className="bg-[#FAF9F6] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E5E0D8] relative animate-in fade-in zoom-in-95 duration-200 text-[#2C2C2C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="btn-close-product-modal"
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 p-2 bg-[#EDE8DF] hover:bg-[#E2DCD0] text-[#2C2C2C] rounded-full transition-colors z-20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Main Body */}
        <div className="p-4 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left: Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#F4F1EA] border border-[#E5E0D8]">
                <img
                  src={selectedProduct.images[activeImageIndex] || selectedProduct.images[0]}
                  alt={selectedProduct.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-300"
                />
                {selectedProduct.discountPercent && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#8C3E3E] text-[#FAF9F6] text-xs font-black rounded-lg shadow-xs">
                    -{selectedProduct.discountPercent}% OFF
                  </span>
                )}
                <button
                  onClick={() => toggleWishlist(selectedProduct.id)}
                  className="absolute top-3 right-3 p-2.5 bg-[#FAF9F6]/90 hover:bg-white text-[#2C2C2C] rounded-full shadow-xs backdrop-blur-xs transition-transform active:scale-90 cursor-pointer"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isWishlisted ? 'fill-[#8C3E3E] text-[#8C3E3E]' : 'text-[#7D7971]'
                    }`}
                  />
                </button>
              </div>

              {/* Thumbnails */}
              {selectedProduct.images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  {selectedProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                        activeImageIndex === idx
                          ? 'border-[#5A5A40] ring-2 ring-[#5A5A40]/30'
                          : 'border-[#E5E0D8] hover:border-[#D8D2C2]'
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Local Vendor Trust Card */}
              <div className="p-4 bg-[#F4F1EA] border border-[#E5E0D8] rounded-2xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] flex items-center justify-center font-bold text-xs">
                      <Store className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#2C2C2C]">{selectedProduct.vendorName}</div>
                      <div className="text-[11px] text-[#7D7971] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#5A5A40]" />
                        <span>{selectedProduct.vendorDistrict}, Bangladesh</span>
                      </div>
                    </div>
                  </div>
                  <div className="px-2 py-1 bg-[#5A5A40] text-[#FAF9F6] text-[10px] font-bold rounded-md">
                    Verified BD Vendor
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Product Info & Actions */}
            <div className="flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Badge & Category */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5A5A40] bg-[#EDE8DF] border border-[#D8D2C2] px-2.5 py-1 rounded-md">
                    {selectedProduct.category}
                  </span>
                  {selectedProduct.badge && (
                    <span className="text-xs font-bold text-[#8C6D3E] bg-[#F4F1EA] border border-[#E5E0D8] px-2.5 py-1 rounded-md">
                      {selectedProduct.badge}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#2C2C2C] leading-snug">
                  {selectedProduct.title}
                </h1>

                {/* Ratings & Total Reviews */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-[#D4AF37]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= Math.round(selectedProduct.rating)
                            ? 'fill-[#D4AF37] text-[#D4AF37]'
                            : 'text-[#D8D2C2]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-[#2C2C2C]">
                    {selectedProduct.rating.toFixed(1)}
                  </span>
                  <span className="text-xs text-[#D8D2C2]">•</span>
                  <span className="text-xs text-[#7D7971] font-medium">
                    {reviews.length} Verified Customer Ratings
                  </span>
                </div>

                {/* Price Display */}
                <div className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] flex items-baseline gap-3">
                  <span className="text-2xl sm:text-3xl font-black text-[#2C2C2C]">
                    {formatBDT(selectedProduct.price)}
                  </span>
                  {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
                    <>
                      <span className="text-sm text-[#7D7971] line-through">
                        {formatBDT(selectedProduct.originalPrice)}
                      </span>
                      <span className="text-xs font-bold text-[#8C3E3E] bg-rose-50 px-2 py-0.5 rounded">
                        Save {formatBDT(selectedProduct.originalPrice - selectedProduct.price)}
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#6E6A61] leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Delivery Fee Notice (Bangladesh Cascading) */}
                <div className="p-3 bg-[#EDE8DF] border border-[#D8D2C2] rounded-xl space-y-1.5 text-xs text-[#2C2C2C]">
                  <div className="flex items-center gap-2 font-semibold text-[#5A5A40]">
                    <Truck className="w-4 h-4" />
                    <span>
                      Delivery to {userDistrict}: <strong>৳{deliveryInfo.fee}</strong> ({deliveryInfo.estimatedDays})
                    </span>
                  </div>
                  <div className="text-[11px] text-[#6E6A61] flex items-center gap-2">
                    <span>• Cash on Delivery Available</span>
                    <span>• bKash / Nagad Instant</span>
                    <span>• Pathao Express Partner</span>
                  </div>
                </div>

                {/* Quantity Selector */}
                <div className="flex items-center gap-4 pt-2">
                  <span className="text-xs font-bold text-[#2C2C2C]">Quantity:</span>
                  <div className="flex items-center border border-[#D8D2C2] rounded-xl overflow-hidden bg-white">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 text-[#2C2C2C] hover:bg-[#F4F1EA] transition-colors cursor-pointer"
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 font-bold text-sm text-[#2C2C2C]">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(selectedProduct.stock, quantity + 1))}
                      className="p-2 text-[#2C2C2C] hover:bg-[#F4F1EA] transition-colors cursor-pointer"
                      disabled={quantity >= selectedProduct.stock}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-xs text-[#7D7971]">
                    ({selectedProduct.stock} units in stock)
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-[#E5E0D8]">
                {addedToast && (
                  <div className="p-2.5 bg-[#4A5D4E] text-[#FAF9F6] text-xs font-bold rounded-xl flex items-center justify-center gap-2 animate-in fade-in">
                    <CheckCircle2 className="w-4 h-4" /> Added {quantity} item(s) to cart!
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <button
                    id="btn-modal-add-to-cart"
                    onClick={handleAddToCart}
                    className="py-3 px-4 bg-[#2C2C2C] hover:bg-[#1E2319] text-[#FAF9F6] text-xs sm:text-sm font-bold rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors active:scale-95 cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                  </button>

                  <button
                    id="btn-modal-buy-now"
                    onClick={handleBuyNow}
                    className="py-3 px-4 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs sm:text-sm font-bold rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors active:scale-95 cursor-pointer"
                  >
                    <Zap className="w-4 h-4 fill-white" /> Buy Now (অর্ডার করুন)
                  </button>
                </div>

                {/* Guarantees */}
                <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[11px] text-[#7D7971]">
                  <div className="flex flex-col items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#5A5A40]" />
                    <span>100% Authentic</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <RotateCcw className="w-4 h-4 text-[#5A5A40]" />
                    <span>7 Days Return</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Truck className="w-4 h-4 text-[#5A5A40]" />
                    <span>Live Tracking</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Section: Specifications, Reviews, Vendor Info */}
          <div className="mt-12 pt-8 border-t border-[#E5E0D8]">
            <div className="flex items-center gap-4 border-b border-[#E5E0D8] mb-6">
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-3 text-xs sm:text-sm font-bold transition-all relative cursor-pointer ${
                  activeTab === 'specs'
                    ? 'text-[#5A5A40] border-b-2 border-[#5A5A40]'
                    : 'text-[#7D7971] hover:text-[#2C2C2C]'
                }`}
              >
                Specifications & Features
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 text-xs sm:text-sm font-bold transition-all relative flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'text-[#5A5A40] border-b-2 border-[#5A5A40]'
                    : 'text-[#7D7971] hover:text-[#2C2C2C]'
                }`}
              >
                <span>Customer Reviews</span>
                <span className="px-2 py-0.5 bg-[#EDE8DF] text-[#5A5A40] rounded-full text-xs font-semibold">
                  {reviews.length}
                </span>
              </button>
            </div>

            {/* Specifications Tab */}
            {activeTab === 'specs' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProduct.specs.map((spec, i) => (
                    <div
                      key={i}
                      className="p-3 bg-[#F4F1EA] rounded-xl border border-[#E5E0D8] flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs gap-1"
                    >
                      <span className="font-semibold text-[#7D7971]">{spec.name}</span>
                      <span className="font-bold text-[#2C2C2C]">{spec.value}</span>
                    </div>
                  ))}
                </div>

                {selectedProduct.tags.length > 0 && (
                  <div className="pt-4 flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="text-[#7D7971] font-medium">Tags:</span>
                    {selectedProduct.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-[#EDE8DF] text-[#5A5A40] rounded-lg text-xs"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="space-y-8">
                {/* Rating Overview & Summary */}
                <div className="p-6 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  <div className="text-center md:border-r border-[#E5E0D8]">
                    <div className="text-4xl font-black text-[#2C2C2C] mb-1">
                      {selectedProduct.rating.toFixed(1)}
                    </div>
                    <div className="flex items-center justify-center gap-1 text-[#D4AF37] mb-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= Math.round(selectedProduct.rating)
                              ? 'fill-[#D4AF37] text-[#D4AF37]'
                              : 'text-[#D8D2C2]'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-xs text-[#7D7971]">
                      Based on {reviews.length} verified ratings
                    </div>
                  </div>

                  {/* Rating distribution bars */}
                  <div className="space-y-1.5 text-xs">
                    {ratingCounts.map(({ stars, count, percentage }) => (
                      <div key={stars} className="flex items-center gap-2">
                        <span className="w-10 text-[#6E6A61] font-medium">{stars} Star</span>
                        <div className="flex-1 h-2 bg-[#E5E0D8] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#5A5A40] rounded-full"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="w-6 text-right text-[#7D7971]">{count}</span>
                      </div>
                    ))}
                  </div>

                  {/* Write a review button */}
                  <div className="text-center">
                    <button
                      id="btn-write-review-tab"
                      onClick={handleOpenReviewModal}
                      className="px-4 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl shadow-xs inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <MessageSquarePlus className="w-4 h-4" />
                      Write a Review (রিভিউ দিন)
                    </button>
                    <p className="text-[11px] text-[#7D7971] mt-2">
                      Share your experience with Bangladeshi community
                    </p>
                  </div>
                </div>

                {/* Reviews List */}
                <div className="space-y-4">
                  {reviews.length === 0 ? (
                    <div className="text-center py-8 text-[#7D7971] text-xs">
                      No customer reviews yet. Be the first to review this product!
                    </div>
                  ) : (
                    reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-4 bg-white rounded-2xl border border-[#E5E0D8] space-y-3 shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <img
                              src={
                                rev.userAvatar ||
                                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
                              }
                              alt={rev.userName}
                              className="w-9 h-9 rounded-full object-cover border border-[#E5E0D8]"
                            />
                            <div>
                              <div className="text-xs font-bold text-[#2C2C2C] flex items-center gap-2">
                                <span>{rev.userName}</span>
                                {rev.verifiedPurchase && (
                                  <span className="text-[10px] font-semibold text-[#5A5A40] bg-[#EDE8DF] border border-[#D8D2C2] px-1.5 py-0.5 rounded">
                                    Verified Buyer
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[#7D7971] flex items-center gap-1.5">
                                <span>{rev.userDistrict || 'Dhaka'}</span>
                                <span>•</span>
                                <span>{rev.date}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-0.5 text-[#D4AF37]">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`w-3.5 h-3.5 ${
                                  s <= rev.rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-[#E5E0D8]'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-[#2C2C2C] leading-relaxed">
                          {rev.comment}
                        </p>

                        {rev.images && rev.images.length > 0 && (
                          <div className="flex items-center gap-2 pt-1">
                            {rev.images.map((img, idx) => (
                              <img
                                key={idx}
                                src={img}
                                alt="User review attachment"
                                className="w-16 h-16 rounded-lg object-cover border border-[#E5E0D8]"
                              />
                            ))}
                          </div>
                        )}

                        <div className="pt-2 flex items-center justify-between text-xs text-[#7D7971]">
                          <button
                            onClick={() => markReviewHelpful(rev.id)}
                            className="flex items-center gap-1.5 text-[#6E6A61] hover:text-[#5A5A40] font-medium transition-colors cursor-pointer"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>Helpful ({rev.helpfulCount})</span>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
