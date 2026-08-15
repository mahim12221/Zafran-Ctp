import React, { useState } from 'react';
import {
  X,
  Store,
  DollarSign,
  Package,
  ShoppingCart,
  Star,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Truck,
  MapPin,
  TrendingUp,
  AlertCircle,
  Eye,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, ProductSpec } from '../types';
import { BANGLADESH_DIVISIONS } from '../data/bangladeshGeo';

export const VendorDashboard: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    currentVendor,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    formatBDT,
    categories,
    setSelectedOrderForTracking,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'analytics' | 'add-product'>('inventory');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Add Product Form State
  const [title, setTitle] = useState('');
  const [titleBn, setTitleBn] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<number>(4500);
  const [originalPrice, setOriginalPrice] = useState<number>(5500);
  const [stock, setStock] = useState<number>(20);
  const [category, setCategory] = useState<string>('smartphones');
  const [imageUrl, setImageUrl] = useState('');
  const [badge, setBadge] = useState('Official Warranty');
  const [specs, setSpecs] = useState<ProductSpec[]>([
    { name: 'Warranty', value: '1 Year Official Warranty' },
    { name: 'Condition', value: '100% Brand New Box Intact' },
  ]);

  if (activeModal !== 'vendor-dashboard') return null;

  const vendorProducts = products.filter((p) => p.vendorId === currentVendor?.id || p.vendorName === currentVendor?.storeName);
  const vendorOrders = orders.filter((o) =>
    o.items.some((item) => item.product.vendorId === currentVendor?.id || item.product.vendorName === currentVendor?.storeName)
  );

  const totalVendorRevenue = vendorOrders.reduce((sum, ord) => sum + ord.subtotal, 0);

  const handleAddSpec = () => {
    setSpecs([...specs, { name: '', value: '' }]);
  };

  const handleSpecChange = (index: number, field: 'name' | 'value', val: string) => {
    const updated = [...specs];
    updated[index][field] = val;
    setSpecs(updated);
  };

  const handleRemoveSpec = (index: number) => {
    setSpecs(specs.filter((_, i) => i !== index));
  };

  const handleSaveNewProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !category) {
      alert('Please fill all required product fields.');
      return;
    }

    const defaultImg = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80';
    const discount = originalPrice && originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        title,
        titleBn,
        description,
        price,
        originalPrice,
        discountPercent: discount,
        stock,
        category,
        images: imageUrl ? [imageUrl] : editingProduct.images,
        badge,
        specs: specs.filter((s) => s.name && s.value),
      });
      setEditingProduct(null);
    } else {
      addProduct({
        title,
        titleBn,
        description: description || `${title} from ${currentVendor?.storeName}`,
        price,
        originalPrice,
        discountPercent: discount,
        stock,
        category,
        images: [imageUrl || defaultImg],
        vendorId: currentVendor?.id || 'v_techland',
        vendorName: currentVendor?.storeName || 'TechLand BD Central',
        vendorDistrict: currentVendor?.district || 'Dhaka',
        vendorRating: currentVendor?.rating || 4.9,
        specs: specs.filter((s) => s.name && s.value),
        tags: [category, 'gadgets', 'tech'],
        badge: badge || 'Official',
      });
    }

    // Reset Form
    setTitle('');
    setTitleBn('');
    setDescription('');
    setImageUrl('');
    setActiveTab('inventory');
  };

  const handleStartEdit = (p: Product) => {
    setEditingProduct(p);
    setTitle(p.title);
    setTitleBn(p.titleBn || '');
    setDescription(p.description);
    setPrice(p.price);
    setOriginalPrice(p.originalPrice || p.price);
    setStock(p.stock);
    setCategory(p.category);
    setImageUrl(p.images[0] || '');
    setBadge(p.badge || '');
    setSpecs(p.specs.length > 0 ? p.specs : [{ name: 'Origin', value: 'Bangladesh' }]);
    setActiveTab('add-product');
  };

  return (
    <div
      id="vendor-dashboard-overlay"
      className="fixed inset-0 z-50 bg-[#1E2319]/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      onClick={() => setActiveModal(null)}
    >
      <div
        id="vendor-dashboard-content"
        className="bg-[#FAF9F6] rounded-3xl max-w-5xl w-full max-h-[94vh] overflow-y-auto shadow-2xl border border-[#E5E0D8] relative animate-in fade-in zoom-in-95 text-[#2C2C2C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#383E31] flex items-center justify-between bg-[#242A1D] text-[#FAF9F6] rounded-t-3xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2E3626] border border-[#4A543E] flex items-center justify-center text-[#D8D2C2]">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold text-[#FAF9F6]">
                  {currentVendor?.storeName || 'Vendor Merchant Center'}
                </h2>
                <span className="px-2 py-0.5 bg-[#2E3626] text-[#D8D2C2] border border-[#4A543E] text-[10px] font-bold rounded-md">
                  Verified Local Partner
                </span>
              </div>
              <p className="text-xs text-[#A8A295]">
                {currentVendor?.district}, {currentVendor?.division} • Trade License:{' '}
                {currentVendor?.tradeLicenseNumber}
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveModal(null)}
            className="p-2 text-[#D8D2C2] hover:text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Metric Tiles */}
        <div className="p-4 sm:p-6 bg-[#F4F1EA] border-b border-[#E5E0D8]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#E5E0D8] shadow-xs">
              <div className="flex items-center justify-between text-[#7D7971] text-xs font-semibold">
                <span>Total Revenue</span>
                <DollarSign className="w-4 h-4 text-[#5A5A40]" />
              </div>
              <div className="text-lg sm:text-xl font-black text-[#2C2C2C] mt-1">
                {formatBDT(currentVendor?.revenue || totalVendorRevenue || 1845000)}
              </div>
              <div className="text-[11px] text-[#5A5A40] font-medium flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />
                <span>+18.4% this month</span>
              </div>
            </div>

            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#E5E0D8] shadow-xs">
              <div className="flex items-center justify-between text-[#7D7971] text-xs font-semibold">
                <span>Total Orders</span>
                <ShoppingCart className="w-4 h-4 text-[#5A5A40]" />
              </div>
              <div className="text-lg sm:text-xl font-black text-[#2C2C2C] mt-1">
                {currentVendor?.totalSales || 840} units
              </div>
              <div className="text-[11px] text-[#7D7971] mt-1">
                {vendorOrders.length} recent orders
              </div>
            </div>

            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#E5E0D8] shadow-xs">
              <div className="flex items-center justify-between text-[#7D7971] text-xs font-semibold">
                <span>Active Listings</span>
                <Package className="w-4 h-4 text-[#5A5A40]" />
              </div>
              <div className="text-lg sm:text-xl font-black text-[#2C2C2C] mt-1">
                {vendorProducts.length} items
              </div>
              <div className="text-[11px] text-[#7D7971] mt-1">All in stock</div>
            </div>

            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#E5E0D8] shadow-xs">
              <div className="flex items-center justify-between text-[#7D7971] text-xs font-semibold">
                <span>Store Rating</span>
                <Star className="w-4 h-4 text-[#8C7A3E] fill-[#8C7A3E]" />
              </div>
              <div className="text-lg sm:text-xl font-black text-[#2C2C2C] mt-1">
                {currentVendor?.rating || 4.9} ★
              </div>
              <div className="text-[11px] text-[#7D7971] mt-1">
                {currentVendor?.reviewCount || 312} customer reviews
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'inventory'
                  ? 'bg-[#242A1D] text-[#FAF9F6]'
                  : 'bg-[#FAF9F6] border border-[#E5E0D8] text-[#6E6A61] hover:bg-[#EDE8DF]'
              }`}
            >
              Inventory Management ({vendorProducts.length})
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#242A1D] text-[#FAF9F6]'
                  : 'bg-[#FAF9F6] border border-[#E5E0D8] text-[#6E6A61] hover:bg-[#EDE8DF]'
              }`}
            >
              Customer Orders ({vendorOrders.length})
            </button>

            <button
              onClick={() => {
                setEditingProduct(null);
                setActiveTab('add-product');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'add-product'
                  ? 'bg-[#5A5A40] text-[#FAF9F6]'
                  : 'bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] hover:bg-[#E5E0D8]'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Product (নতুন পণ্য যোগ)</span>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-4 sm:p-6">
          {/* TAB 1: INVENTORY MANAGEMENT */}
          {activeTab === 'inventory' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-[#2C2C2C]">
                  Products in Your Store Inventory
                </h3>
                <span className="text-xs text-[#7D7971]">
                  Live pricing and stock synched in real time
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vendorProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] shadow-xs flex gap-3.5"
                  >
                    <img
                      src={prod.images[0]}
                      alt=""
                      className="w-20 h-20 rounded-xl object-cover shrink-0 bg-white border border-[#E5E0D8]"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-xs font-bold text-[#2C2C2C] line-clamp-1">
                            {prod.title}
                          </h4>
                          <span className="px-2 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-[10px] font-bold rounded">
                            {prod.category}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-sm font-black text-[#5A5A40]">
                            {formatBDT(prod.price)}
                          </span>
                          {prod.originalPrice && (
                            <span className="text-xs text-[#A8A295] line-through">
                              {formatBDT(prod.originalPrice)}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[#7D7971] mt-0.5">
                          Stock Level: <strong className="text-[#2C2C2C]">{prod.stock} units</strong> • {prod.reviewCount} reviews
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-[#E5E0D8]">
                        <button
                          onClick={() => handleStartEdit(prod)}
                          className="px-2.5 py-1 bg-[#FAF9F6] border border-[#E5E0D8] hover:bg-[#EDE8DF] text-[#2C2C2C] rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-3 h-3" /> Edit
                        </button>
                        <button
                          onClick={() => deleteProduct(prod.id)}
                          className="px-2.5 py-1 bg-rose-50 border border-rose-200 hover:bg-rose-100 text-[#8C3E3E] rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: CUSTOMER ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-[#2C2C2C]">
                  Customer Orders Assigned to You
                </h3>
                <span className="text-xs text-[#7D7971]">
                  Pack items and dispatch to Pathao/RedX couriers
                </span>
              </div>

              {vendorOrders.length === 0 ? (
                <div className="text-center py-12 text-[#A8A295] text-xs">
                  No orders yet for this vendor.
                </div>
              ) : (
                <div className="space-y-3">
                  {vendorOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E0D8] pb-2.5">
                        <div>
                          <div className="text-xs font-bold text-[#2C2C2C] flex items-center gap-2">
                            <span>Order #{ord.orderNumber}</span>
                            <span className="px-2 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-[10px] font-black uppercase rounded">
                              {ord.status.replace(/_/g, ' ')}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#7D7971]">
                            Customer: {ord.customerName} ({ord.customerPhone}) • {ord.deliveryAddress.district}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-sm font-black text-[#2C2C2C]">
                            {formatBDT(ord.totalAmount)}
                          </div>
                          <div className="text-[10px] font-bold text-[#7D7971] uppercase">
                            Method: {ord.paymentMethod}
                          </div>
                        </div>
                      </div>

                      {/* Action buttons to update status */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs text-[#6E6A61]">
                          Assigned Courier: <strong>{ord.courierDetails.name}</strong> (Consignment: {ord.courierDetails.trackingId})
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedOrderForTracking(ord);
                              setActiveModal('order-tracking');
                            }}
                            className="px-3 py-1.5 bg-[#FAF9F6] border border-[#E5E0D8] hover:bg-[#EDE8DF] text-[#2C2C2C] text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" /> View Live Track
                          </button>

                          {ord.status === 'placed' && (
                            <button
                              onClick={() => updateOrderStatus(ord.id, 'confirmed')}
                              className="px-3 py-1.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl cursor-pointer"
                            >
                              Confirm Stock
                            </button>
                          )}

                          {ord.status === 'confirmed' && (
                            <button
                              onClick={() => updateOrderStatus(ord.id, 'processing')}
                              className="px-3 py-1.5 bg-[#8C7A3E] hover:bg-[#786834] text-[#FAF9F6] text-xs font-bold rounded-xl cursor-pointer"
                            >
                              Mark as Packed
                            </button>
                          )}

                          {ord.status === 'processing' && (
                            <button
                              onClick={() => updateOrderStatus(ord.id, 'shipped')}
                              className="px-3 py-1.5 bg-[#242A1D] hover:bg-[#1E2319] text-[#FAF9F6] text-xs font-bold rounded-xl cursor-pointer"
                            >
                              Handover to Courier
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ADD / EDIT PRODUCT FORM */}
          {activeTab === 'add-product' && (
            <form onSubmit={handleSaveNewProduct} className="space-y-4 max-w-2xl">
              <h3 className="text-sm font-extrabold text-[#2C2C2C] border-b border-[#E5E0D8] pb-2">
                {editingProduct ? 'Edit Product Details' : 'Add New Product to Store Catalog'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Product Title (English) <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Original Sonargaon Jamdani Saree"
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Product Title (বাংলা)
                  </label>
                  <input
                    type="text"
                    value={titleBn}
                    onChange={(e) => setTitleBn(e.target.value)}
                    placeholder="e.g. আসল সোনারগাঁও জামদানি শাড়ি"
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Category (ক্যাটাগরি) <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-semibold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Badge / Tag (e.g. GI Certified, Best Seller)
                  </label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="e.g. 100% Pure, GI Certified"
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Selling Price (৳ BDT) <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={10}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-bold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Original Strike Price (৳ BDT)
                  </label>
                  <input
                    type="number"
                    min={10}
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Stock Quantity (মজুত সংখ্যা) <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={stock}
                    onChange={(e) => setStock(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-bold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Image URL (ছবি লিংক)
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Product Description (পণ্যের বিবরণ)
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Detailed craftsmanship, materials, size specifications..."
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>
              </div>

              {/* Dynamic Specifications */}
              <div className="space-y-2 pt-3 border-t border-[#E5E0D8]">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#2C2C2C]">
                    Product Specifications (স্পেসিফিকেশন)
                  </label>
                  <button
                    type="button"
                    onClick={handleAddSpec}
                    className="text-xs font-semibold text-[#5A5A40] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Spec Line
                  </button>
                </div>

                {specs.map((s, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Spec Name (e.g. Fabric)"
                      value={s.name}
                      onChange={(e) => handleSpecChange(idx, 'name', e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-white border border-[#D8D2C2] rounded-lg text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Value (e.g. 100 Count Cotton)"
                      value={s.value}
                      onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-white border border-[#D8D2C2] rounded-lg text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveSpec(idx)}
                      className="p-1 text-rose-500 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('inventory')}
                  className="px-5 py-2.5 border border-[#D8D2C2] text-[#2C2C2C] text-xs font-bold rounded-xl hover:bg-[#F4F1EA] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl shadow-md cursor-pointer"
                >
                  {editingProduct ? 'Save Changes' : 'Publish Product to Zafran Tech'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
