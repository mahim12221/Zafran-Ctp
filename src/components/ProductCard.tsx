import React from 'react';
import { Star, ShoppingCart, Heart, MapPin, Check } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    formatBDT,
    addToCart,
    wishlist,
    toggleWishlist,
    setSelectedProduct,
    setActiveModal,
  } = useStore();

  const isWishlisted = wishlist.includes(product.id);
  const [addedAnimation, setAddedAnimation] = React.useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  const handleCardClick = () => {
    setSelectedProduct(product);
    setActiveModal('product-details');
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={handleCardClick}
      className="group bg-white rounded-2xl border border-[#E5E0D8] hover:border-[#5A5A40] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden cursor-pointer relative"
    >
      {/* Image Container */}
      <div className="relative aspect-4/3 sm:aspect-square w-full bg-[#F4F1EA] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="px-2 py-0.5 bg-[#5A5A40] text-[#FAF9F6] text-[11px] font-bold rounded-md shadow-xs">
              {product.badge}
            </span>
          )}
          {product.discountPercent && product.discountPercent > 0 && (
            <span className="px-2 py-0.5 bg-[#8C3E3E] text-[#FAF9F6] text-[11px] font-extrabold rounded-md shadow-xs">
              -{product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          id={`wishlist-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-2.5 right-2.5 p-2 bg-[#FAF9F6]/90 hover:bg-white text-[#2C2C2C] rounded-full shadow-xs backdrop-blur-xs transition-transform active:scale-90 z-10 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#8C3E3E] text-[#8C3E3E]' : 'text-[#7D7971] hover:text-[#8C3E3E]'
            }`}
          />
        </button>

        {/* Stock Alert Badge */}
        {product.stock <= 5 && product.stock > 0 && (
          <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#EDE8DF] text-[#8C6D3E] font-bold text-[10px] rounded border border-[#D8D2C2] backdrop-blur-xs">
            Only {product.stock} left in stock!
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2.5">
        <div>
          {/* Vendor & District Tag */}
          <div className="flex items-center gap-1.5 text-[11px] text-[#7D7971] mb-1">
            <MapPin className="w-3 h-3 text-[#5A5A40] shrink-0" />
            <span className="truncate font-medium">{product.vendorName}</span>
            <span className="text-[#D8D2C2]">•</span>
            <span className="shrink-0 text-[#7D7971]">{product.vendorDistrict}</span>
          </div>

          {/* Title */}
          <h3 className="text-sm font-bold text-[#2C2C2C] line-clamp-2 leading-snug group-hover:text-[#5A5A40] transition-colors">
            {product.title}
          </h3>

          {/* Ratings & Reviews */}
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-[#F4F1EA] border border-[#E5E0D8] rounded text-[#8C6D3E] text-xs font-bold">
              <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
              <span>{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-xs text-[#7D7971]">({product.reviewCount} reviews)</span>
          </div>
        </div>

        {/* Pricing & Add to Cart Action */}
        <div className="pt-2 border-t border-[#E5E0D8] flex items-center justify-between gap-2">
          <div>
            <div className="text-base sm:text-lg font-extrabold text-[#2C2C2C] tracking-tight">
              {formatBDT(product.price)}
            </div>
            {product.originalPrice && product.originalPrice > product.price && (
              <div className="text-xs text-[#7D7971] line-through">
                {formatBDT(product.originalPrice)}
              </div>
            )}
          </div>

          <button
            id={`add-cart-btn-${product.id}`}
            onClick={handleQuickAdd}
            className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs active:scale-95 cursor-pointer ${
              addedAnimation
                ? 'bg-[#4A5D4E] text-[#FAF9F6]'
                : 'bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6]'
            }`}
            title="Add to Cart"
          >
            {addedAnimation ? (
              <>
                <Check className="w-4 h-4 text-[#D8D2C2]" />
                <span className="hidden sm:inline">Added</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
