import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Users,
  Store,
  DollarSign,
  Package,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Plus,
  Edit2,
  Trash2,
  Eye,
  AlertTriangle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, ProductSpec } from '../types';

export const AdminPanel: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    vendors,
    approveVendor,
    rejectVendor,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    formatBDT,
    categories,
    setSelectedOrderForTracking,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'vendors' | 'products' | 'orders' | 'add-product'>('vendors');
  const [rejectReasonModal, setRejectReasonModal] = useState<string | null>(null);
  const [rejectReasonInput, setRejectReasonInput] = useState('Invalid trade license document');

  // Add/Edit Product State for Admin
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [title, setTitle] = useState('');
  const [titleBn, setTitleBn] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<number>(15000);
  const [originalPrice, setOriginalPrice] = useState<number>(18000);
  const [stock, setStock] = useState<number>(30);
  const [category, setCategory] = useState<string>('smartphones');
  const [imageUrl, setImageUrl] = useState('');
  const [vendorName, setVendorName] = useState('Zafran Official Tech Hub');
  const [vendorDistrict, setVendorDistrict] = useState('Dhaka');
  const [badge, setBadge] = useState('Zafran Official');
  const [specs, setSpecs] = useState<ProductSpec[]>([
    { name: 'Official Warranty', value: '1 Year BTRC / Brand Official Warranty' },
    { name: 'Condition', value: '100% Brand New Intact' },
  ]);

  if (activeModal !== 'admin-panel') return null;

  const totalGMV = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const platformCommission = Math.round(totalGMV * 0.05); // 5% platform commission
  const pendingVendors = vendors.filter((v) => v.status === 'pending');
  const approvedVendors = vendors.filter((v) => v.status === 'approved');

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !category) {
      alert('Please fill out required fields.');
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
        vendorName,
        vendorDistrict,
        images: imageUrl ? [imageUrl] : editingProduct.images,
        badge,
        specs: specs.filter((s) => s.name && s.value),
      });
      setEditingProduct(null);
    } else {
      addProduct({
        title,
        titleBn,
        description: description || `${title} curated by Zafran Tech Admin Team`,
        price,
        originalPrice,
        discountPercent: discount,
        stock,
        category,
        images: [imageUrl || defaultImg],
        vendorId: 'v_admin_curated',
        vendorName: vendorName || 'Zafran Tech Curated',
        vendorDistrict: vendorDistrict || 'Dhaka',
        vendorRating: 5.0,
        specs: specs.filter((s) => s.name && s.value),
        tags: [category, 'featured', 'gadgets', 'tech'],
        badge: badge || 'Verified',
        isFeatured: true,
      });
    }

    // Reset
    setTitle('');
    setTitleBn('');
    setDescription('');
    setImageUrl('');
    setActiveTab('products');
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
    setVendorName(p.vendorName);
    setVendorDistrict(p.vendorDistrict);
    setImageUrl(p.images[0] || '');
    setBadge(p.badge || '');
    setSpecs(p.specs.length > 0 ? p.specs : [{ name: 'Origin', value: 'Bangladesh' }]);
    setActiveTab('add-product');
  };

  return (
    <div
      id="admin-panel-overlay"
      className="fixed inset-0 z-50 bg-[#1E2319]/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      onClick={() => setActiveModal(null)}
    >
      <div
        id="admin-panel-content"
        className="bg-[#FAF9F6] rounded-3xl max-w-5xl w-full max-h-[94vh] overflow-y-auto shadow-2xl border border-[#E5E0D8] relative animate-in fade-in zoom-in-95 text-[#2C2C2C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#383E31] flex items-center justify-between bg-[#242A1D] text-[#FAF9F6] rounded-t-3xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2E3626] border border-[#4A543E] flex items-center justify-center text-[#D8D2C2]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold text-[#FAF9F6]">
                  Zafran Tech Admin Platform Portal
                </h2>
                <span className="px-2 py-0.5 bg-[#2E3626] text-[#D8D2C2] border border-[#4A543E] text-[10px] font-bold rounded-md">
                  Super Admin
                </span>
              </div>
              <p className="text-xs text-[#A8A295]">
                Governance, vendor approvals, full catalog pricing control & marketplace monitoring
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

        {/* Metric Summary */}
        <div className="p-4 sm:p-6 bg-[#F4F1EA] border-b border-[#E5E0D8]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#E5E0D8] shadow-xs">
              <div className="flex items-center justify-between text-[#7D7971] text-xs font-semibold">
                <span>Platform GMV</span>
                <DollarSign className="w-4 h-4 text-[#5A5A40]" />
              </div>
              <div className="text-lg sm:text-xl font-black text-[#2C2C2C] mt-1">
                {formatBDT(totalGMV || 12450000)}
              </div>
              <div className="text-[11px] text-[#5A5A40] font-medium flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />
                <span>Earned 5% Commission ({formatBDT(platformCommission)})</span>
              </div>
            </div>

            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#E5E0D8] shadow-xs">
              <div className="flex items-center justify-between text-[#7D7971] text-xs font-semibold">
                <span>Total Vendors</span>
                <Store className="w-4 h-4 text-[#8C7A3E]" />
              </div>
              <div className="text-lg sm:text-xl font-black text-[#2C2C2C] mt-1">
                {vendors.length} Stores
              </div>
              <div className="text-[11px] text-[#8C7A3E] font-bold mt-1">
                {pendingVendors.length} Application(s) Pending Review
              </div>
            </div>

            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#E5E0D8] shadow-xs">
              <div className="flex items-center justify-between text-[#7D7971] text-xs font-semibold">
                <span>Total Products</span>
                <Package className="w-4 h-4 text-[#5A5A40]" />
              </div>
              <div className="text-lg sm:text-xl font-black text-[#2C2C2C] mt-1">
                {products.length} Listed
              </div>
              <div className="text-[11px] text-[#7D7971] mt-1">Across 6 Categories</div>
            </div>

            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#E5E0D8] shadow-xs">
              <div className="flex items-center justify-between text-[#7D7971] text-xs font-semibold">
                <span>Platform Orders</span>
                <Users className="w-4 h-4 text-[#5A5A40]" />
              </div>
              <div className="text-lg sm:text-xl font-black text-[#2C2C2C] mt-1">
                {orders.length} Orders
              </div>
              <div className="text-[11px] text-[#5A5A40] font-medium mt-1">
                Live Courier Connected
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveTab('vendors')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'vendors'
                  ? 'bg-[#242A1D] text-[#FAF9F6]'
                  : 'bg-[#FAF9F6] border border-[#E5E0D8] text-[#6E6A61] hover:bg-[#EDE8DF]'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>Vendor Approvals ({pendingVendors.length} Pending)</span>
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-[#242A1D] text-[#FAF9F6]'
                  : 'bg-[#FAF9F6] border border-[#E5E0D8] text-[#6E6A61] hover:bg-[#EDE8DF]'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Manage All Products ({products.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#242A1D] text-[#FAF9F6]'
                  : 'bg-[#FAF9F6] border border-[#E5E0D8] text-[#6E6A61] hover:bg-[#EDE8DF]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>All Platform Orders ({orders.length})</span>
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
              <span>Add Platform Product (এডমিন নতুন পণ্য)</span>
            </button>
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="p-4 sm:p-6">
          {/* TAB 1: VENDOR MODERATION */}
          {activeTab === 'vendors' && (
            <div className="space-y-6">
              {/* Pending Approvals */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#8C7A3E]" />
                  <h3 className="text-sm font-extrabold text-[#2C2C2C]">
                    Pending Vendor Registrations ({pendingVendors.length})
                  </h3>
                </div>

                {pendingVendors.length === 0 ? (
                  <div className="p-6 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] text-center text-xs text-[#7D7971]">
                    No pending vendor applications right now. All stores are processed!
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pendingVendors.map((v) => (
                      <div
                        key={v.id}
                        className="p-4 bg-[#F4F1EA] border border-[#D8D2C2] rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-[#2C2C2C]">{v.storeName}</span>
                            <span className="px-2 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-[10px] font-extrabold rounded">
                              Pending Review
                            </span>
                          </div>
                          <div className="text-xs text-[#6E6A61]">
                            Owner: <strong>{v.ownerName}</strong> ({v.phone}) • {v.district},{' '}
                            {v.division}
                          </div>
                          <div className="text-[11px] text-[#7D7971]">
                            Trade License: <span className="font-mono">{v.tradeLicenseNumber}</span>{' '}
                            • NID: <span className="font-mono">{v.nidNumber}</span>
                          </div>
                          <p className="text-xs text-[#6E6A61] italic pt-1">{v.description}</p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => approveVendor(v.id)}
                            className="px-4 py-2 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Approve Vendor (অনুমোদন দিন)</span>
                          </button>

                          <button
                            onClick={() => setRejectReasonModal(v.id)}
                            className="px-4 py-2 bg-rose-50 border border-rose-200 hover:bg-rose-100 text-[#8C3E3E] text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                          >
                            <XCircle className="w-4 h-4" />
                            <span>Reject (বাতিল করুন)</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Approved Vendors Directory */}
              <div className="space-y-3 pt-4 border-t border-[#E5E0D8]">
                <h3 className="text-sm font-extrabold text-[#2C2C2C]">
                  Approved Active Stores ({approvedVendors.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {approvedVendors.map((v) => (
                    <div
                      key={v.id}
                      className="p-3.5 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={v.logoUrl}
                          alt=""
                          className="w-10 h-10 rounded-xl object-cover border border-[#E5E0D8]"
                        />
                        <div>
                          <div className="text-xs font-bold text-[#2C2C2C]">{v.storeName}</div>
                          <div className="text-[11px] text-[#7D7971]">
                            {v.district} • {v.totalSales} items sold • {v.rating} ★
                          </div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-[10px] font-bold rounded">
                        Active
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCT MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-[#2C2C2C]">
                  Global Marketplace Products Catalog
                </h3>
                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setActiveTab('add-product');
                  }}
                  className="px-3 py-1.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add New Item
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="p-3.5 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] flex gap-3"
                  >
                    <img
                      src={p.images[0]}
                      alt=""
                      className="w-20 h-20 rounded-xl object-cover shrink-0 bg-white border border-[#E5E0D8]"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-xs font-bold text-[#2C2C2C] line-clamp-1">{p.title}</h4>
                          <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] rounded">
                            {p.category}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#7D7971]">
                          Vendor: <strong>{p.vendorName}</strong> ({p.vendorDistrict})
                        </div>
                        <div className="text-sm font-black text-[#5A5A40] mt-1">
                          {formatBDT(p.price)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-[#E5E0D8]">
                        <button
                          onClick={() => handleStartEdit(p)}
                          className="px-2.5 py-1 bg-[#FAF9F6] border border-[#E5E0D8] hover:bg-[#EDE8DF] text-[#2C2C2C] rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Edit2 className="w-3 h-3" /> Edit Pricing & Info
                        </button>
                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="px-2.5 py-1 bg-rose-50 border border-rose-200 hover:bg-rose-100 text-[#8C3E3E] rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ALL ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold text-[#2C2C2C]">
                All Orders Across Marketplace ({orders.length})
              </h3>
              {orders.map((ord) => (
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
                    <div className="text-xs text-[#6E6A61]">
                      Customer: {ord.customerName} • {ord.deliveryAddress.district},{' '}
                      {ord.deliveryAddress.division}
                    </div>
                    <div className="text-[11px] text-[#7D7971]">
                      Payment: {ord.paymentMethod.toUpperCase()} ({ord.paymentStatus}) • Courier:{' '}
                      {ord.courierDetails.name}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm font-black text-[#2C2C2C]">
                        {formatBDT(ord.totalAmount)}
                      </div>
                      <div className="text-[11px] text-[#A8A295]">{ord.orderDate}</div>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedOrderForTracking(ord);
                        setActiveModal('order-tracking');
                      }}
                      className="p-2 bg-[#FAF9F6] border border-[#E5E0D8] hover:bg-[#EDE8DF] text-[#2C2C2C] rounded-xl cursor-pointer"
                      title="Track Live"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: ADD PRODUCT FORM FOR ADMIN */}
          {activeTab === 'add-product' && (
            <form onSubmit={handleSaveProduct} className="space-y-4 max-w-2xl">
              <h3 className="text-sm font-extrabold text-[#2C2C2C] border-b border-[#E5E0D8] pb-2">
                {editingProduct ? 'Admin: Edit Product Details' : 'Admin: Create New Marketplace Listing'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Product Title <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Traditional Handloom Cotton Panjabi"
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Vendor / Brand Name
                  </label>
                  <input
                    type="text"
                    value={vendorName}
                    onChange={(e) => setVendorName(e.target.value)}
                    placeholder="e.g. Sonar Bangla Crafts"
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Vendor District
                  </label>
                  <input
                    type="text"
                    value={vendorDistrict}
                    onChange={(e) => setVendorDistrict(e.target.value)}
                    placeholder="e.g. Dhaka / Tangail"
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Category <span className="text-[#8C3E3E]">*</span>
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
                    Price (৳ BDT) <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <input
                    type="number"
                    required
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
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">
                    Stock Quantity <span className="text-[#8C3E3E]">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    value={stock}
                    onChange={(e) => setStock(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs font-bold text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">Image URL</label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#2C2C2C] mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Full product details..."
                    className="w-full px-3 py-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('products')}
                  className="px-5 py-2.5 border border-[#D8D2C2] text-[#2C2C2C] text-xs font-bold rounded-xl hover:bg-[#F4F1EA] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl shadow-md cursor-pointer"
                >
                  {editingProduct ? 'Save Changes' : 'Publish Product'}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Reject Modal */}
        {rejectReasonModal && (
          <div className="fixed inset-0 z-60 bg-[#1E2319]/70 flex items-center justify-center p-4">
            <div className="bg-[#FAF9F6] rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl border border-[#E5E0D8] text-[#2C2C2C]">
              <h4 className="text-sm font-bold text-[#2C2C2C]">Provide Rejection Reason</h4>
              <textarea
                rows={3}
                value={rejectReasonInput}
                onChange={(e) => setRejectReasonInput(e.target.value)}
                className="w-full p-2 bg-white border border-[#D8D2C2] rounded-xl text-xs text-[#2C2C2C] focus:ring-2 focus:ring-[#5A5A40] focus:outline-none"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => setRejectReasonModal(null)}
                  className="flex-1 py-2 border border-[#D8D2C2] rounded-xl text-xs font-bold hover:bg-[#F4F1EA] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    rejectVendor(rejectReasonModal, rejectReasonInput);
                    setRejectReasonModal(null);
                  }}
                  className="flex-1 py-2 bg-rose-50 border border-rose-200 hover:bg-rose-100 text-[#8C3E3E] rounded-xl text-xs font-bold cursor-pointer"
                >
                  Confirm Reject
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
