import React, { useState } from 'react';
import { X, Star, Upload, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ReviewModal: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    selectedProductForReview,
    addReview,
    userProfile,
  } = useStore();

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (activeModal !== 'review' || !selectedProductForReview) return null;

  const defaultAddr = userProfile.addresses.find((a) => a.isDefault) || userProfile.addresses[0];
  const userDistrict = defaultAddr ? defaultAddr.district : 'Dhaka';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      alert('Please write your review feedback.');
      return;
    }

    addReview({
      productId: selectedProductForReview.id,
      userId: userProfile.id,
      userName: userProfile.name,
      userAvatar: userProfile.avatarUrl,
      userDistrict,
      rating,
      comment,
      images: photoUrl ? [photoUrl] : undefined,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setActiveModal('product-details');
    }, 1500);
  };

  return (
    <div
      id="review-modal-overlay"
      className="fixed inset-0 z-60 bg-[#1E2319]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setActiveModal('product-details')}
    >
      <div
        id="review-modal-content"
        className="bg-[#FAF9F6] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#E5E0D8] relative animate-in fade-in zoom-in-95 text-[#2C2C2C]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setActiveModal('product-details')}
          className="absolute top-4 right-4 p-2 text-[#7D7971] hover:text-[#2C2C2C] rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-14 h-14 rounded-full bg-[#EDE8DF] text-[#5A5A40] flex items-center justify-center mx-auto border border-[#D8D2C2]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-[#2C2C2C]">Review Submitted!</h3>
            <p className="text-xs text-[#7D7971]">
              Thank you for sharing your genuine tech experience on Zafran.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[#E5E0D8]">
              <img
                src={selectedProductForReview.images[0]}
                alt=""
                className="w-12 h-12 rounded-xl object-cover border border-[#E5E0D8] bg-white"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-xs font-bold text-[#2C2C2C] truncate">
                  {selectedProductForReview.title}
                </h3>
                <p className="text-[11px] text-[#7D7971]">
                  Vendor: {selectedProductForReview.vendorName}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2C2C2C] mb-2">
                Overall Rating (স্টার রেটিং):
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 text-2xl transition-transform hover:scale-110 cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= (hoverRating || rating)
                          ? 'fill-[#8C6D3B] text-[#8C6D3B]'
                          : 'text-[#D8D2C2]'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs font-extrabold text-[#2C2C2C] ml-2">
                  {rating === 5
                    ? 'Excellent (অসাধারণ)'
                    : rating === 4
                    ? 'Very Good (খুব ভালো)'
                    : rating === 3
                    ? 'Average (মোটামুটি)'
                    : rating === 2
                    ? 'Poor (খারাপ)'
                    : 'Terrible (খুব খারাপ)'}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                Your Review / Experience (আপনার অভিজ্ঞতা):
              </label>
              <textarea
                required
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="How was the gadget condition, packaging, performance, and warranty fulfillment? Would you recommend this tech vendor?"
                className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                Attach Photo URL (ঐচ্ছিক ছবির লিংক):
              </label>
              <div className="relative">
                <input
                  type="url"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full pl-9 pr-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                />
                <ImageIcon className="w-4 h-4 text-[#7D7971] absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => setActiveModal('product-details')}
                className="flex-1 py-2.5 border border-[#D8D2C2] text-[#6E6A61] text-xs font-bold rounded-xl hover:bg-[#F4F1EA] cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl shadow-md transition-colors cursor-pointer"
              >
                Submit Review
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
