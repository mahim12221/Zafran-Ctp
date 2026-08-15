/**
 * MongoDB Production Schema Design & Architecture for Zafran
 * Multi-Vendor Tech & Gadgets E-Commerce Platform (Bangladesh Geo-Enabled)
 * 
 * Optimized for MongoDB 6.0+ & Mongoose ODM
 * Includes Collections: Users, Vendors, Products, Orders, Reviews, Categories
 */

export interface MongoCollectionDoc {
  collectionName: string;
  description: string;
  documentStructure: string;
  indexes: Array<{ name: string; keys: Record<string, 1 | -1 | 'text' | '2dsphere'>; options?: Record<string, any> }>;
  sampleDocument: Record<string, any>;
  aggregationPipelines: Array<{ name: string; description: string; pipeline: Array<Record<string, any>> }>;
  validationSchema?: Record<string, any>;
}

export const MONGO_DB_SCHEMA_DOCUMENTATION: Record<string, MongoCollectionDoc> = {
  users: {
    collectionName: 'users',
    description: 'Stores customer, vendor, and administrator credentials, personal identity, embedded delivery address book, saved payment tokens, and regional localization preferences.',
    documentStructure: `
// Users Collection Schema
const UserAddressSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, default: 'Home' }, // 'Home' | 'Office' | 'Village'
  receiverName: { type: String, required: true, trim: true },
  phone: { type: String, required: true, match: /^(\\+8801|01)[3-9]\\d{8}$/ },
  division: { type: String, required: true, index: true },
  district: { type: String, required: true, index: true },
  upazila: { type: String, required: true },
  streetAddress: { type: String, required: true },
  landmark: { type: String, trim: true },
  postalCode: { type: String, match: /^\\d{4}$/ },
  isDefault: { type: Boolean, default: false },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [90.4125, 23.8103] } // [longitude, latitude] (Dhaka default)
  }
}, { _id: true, timestamps: true });

const UserSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Full name is required'], trim: true, maxlength: 100 },
  email: { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true, index: true },
  phone: { type: String, required: [true, 'Mobile number is required'], unique: true, match: /^(\\+8801|01)[3-9]\\d{8}$/, index: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['customer', 'vendor', 'admin', 'moderator'], default: 'customer', index: true },
  avatarUrl: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200' },
  gender: { type: String, enum: ['male', 'female', 'other', 'prefer_not_to_say'], default: 'prefer_not_to_say' },
  dateOfBirth: { type: Date },
  isPhoneVerified: { type: Boolean, default: false },
  isEmailVerified: { type: Boolean, default: false },
  
  // Embedded Addresses
  addresses: [UserAddressSchema],
  
  // Saved Payment Tokens (PCI-DSS Compliant Tokenization / MFS Wallets)
  savedPaymentMethods: [{
    type: { type: String, enum: ['card', 'bkash', 'nagad', 'rocket'], required: true },
    token: { type: String, required: true },
    mask: { type: String, required: true }, // e.g. '•••• 4242' or '017****5678'
    provider: { type: String },
    cardHolder: { type: String },
    expiry: { type: String },
    isDefault: { type: Boolean, default: false }
  }],
  
  // User Personalization & Preferences
  preferences: {
    language: { type: String, enum: ['en', 'bn'], default: 'bn' },
    currency: { type: String, default: 'BDT' },
    smsNotifications: { type: Boolean, default: true },
    emailNotifications: { type: Boolean, default: true },
    whatsappUpdates: { type: Boolean, default: true },
    bKashCashbackAlerts: { type: Boolean, default: true },
    defaultPaymentMethod: { type: String, enum: ['cod', 'bkash', 'nagad', 'card'], default: 'bkash' }
  },
  
  // Associations
  vendorProfileId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', index: true },
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  loyaltyPoints: { type: Number, default: 100, min: 0 },
  lastLoginAt: { type: Date },
  status: { type: String, enum: ['active', 'suspended', 'deactivated'], default: 'active' }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});`,
    indexes: [
      { name: 'email_unique_idx', keys: { email: 1 }, options: { unique: true } },
      { name: 'phone_unique_idx', keys: { phone: 1 }, options: { unique: true } },
      { name: 'role_status_idx', keys: { role: 1, status: 1 } },
      { name: 'addresses_geo_idx', keys: { 'addresses.location': '2dsphere' } },
      { name: 'division_district_idx', keys: { 'addresses.division': 1, 'addresses.district': 1 } }
    ],
    sampleDocument: {
      _id: "65cb7a89f1d2e345678901ab",
      name: "Sadia Rahman",
      email: "sadia.rahman@example.com",
      phone: "+8801712345678",
      role: "customer",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
      gender: "female",
      isPhoneVerified: true,
      addresses: [
        {
          _id: "65cb7a89f1d2e345678901ac",
          title: "Home (Mirpur)",
          receiverName: "Sadia Rahman",
          phone: "+8801712345678",
          division: "Dhaka",
          district: "Dhaka",
          upazila: "Mirpur",
          streetAddress: "House 42, Road 11, Block D, Mirpur-12",
          landmark: "Near Mirpur DOHS gate / Metro Station #12",
          postalCode: "1216",
          isDefault: true,
          location: { type: "Point", coordinates: [90.3654, 23.8223] }
        }
      ],
      preferences: {
        language: "bn",
        currency: "BDT",
        smsNotifications: true,
        whatsappUpdates: true,
        bKashCashbackAlerts: true,
        defaultPaymentMethod: "bkash"
      },
      loyaltyPoints: 350,
      createdAt: "2024-01-15T10:00:00.000Z",
      updatedAt: "2024-08-14T09:15:00.000Z"
    },
    aggregationPipelines: [
      {
        name: "User Regional Distribution by Division",
        description: "Aggregates total customer count grouped by Bangladesh division for targeted regional courier partner allocation.",
        pipeline: [
          { $unwind: "$addresses" },
          { $match: { "addresses.isDefault": true, role: "customer" } },
          { $group: { _id: "$addresses.division", totalUsers: { $sum: 1 }, districts: { $addToSet: "$addresses.district" } } },
          { $sort: { totalUsers: -1 } }
        ]
      }
    ]
  },

  vendors: {
    collectionName: 'vendors',
    description: 'Stores verified local artisans, cottage cooperatives, trade licenses, banking / bKash merchant accounts, verification status, and store metrics.',
    documentStructure: `
const VendorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
  storeName: { type: String, required: [true, 'Store name is required'], trim: true, unique: true, index: true },
  storeSlug: { type: String, required: true, lowercase: true, unique: true },
  ownerName: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String, required: true, match: /^(\\+8801|01)[3-9]\\d{8}$/ },
  
  // Bangladesh Geographic Origin of Store / Workshop
  division: { type: String, required: true, index: true },
  district: { type: String, required: true, index: true },
  upazila: { type: String, required: true },
  address: { type: String, required: true },
  geoPoint: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [long, lat]
  },
  
  // Regulatory & Identity Compliance (Govt of Bangladesh)
  tradeLicenseNumber: { type: String, required: true, trim: true },
  nidNumber: { type: String, required: true, trim: true },
  tinNumber: { type: String, trim: true },
  tradeLicenseDocUrl: { type: String },
  nidDocUrl: { type: String },
  
  // Status Lifecycle
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'suspended'], default: 'pending', index: true },
  rejectionReason: { type: String },
  verifiedAt: { type: Date },
  verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  // Merchant Payment & Payout Accounts
  bKashMerchantNumber: { type: String },
  nagadMerchantNumber: { type: String },
  bankDetails: {
    bankName: { type: String },
    accountName: { type: String },
    accountNumber: { type: String },
    branchName: { type: String },
    routingNumber: { type: String }
  },
  
  // Visual Branding & Story
  logoUrl: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200' },
  bannerUrl: { type: String, default: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1200' },
  description: { type: String, required: true, maxlength: 1000 },
  specialties: [{ type: String }],
  
  // Aggregated Performance (Auto-updated by hooks)
  rating: { type: Number, default: 0, min: 0, max: 5, index: true },
  reviewCount: { type: Number, default: 0 },
  totalProductsCount: { type: Number, default: 0 },
  totalOrdersFulfilled: { type: Number, default: 0 },
  totalSalesVolume: { type: Number, default: 0 },
  commissionRate: { type: Number, default: 5.0 } // 5% platform fee
}, {
  timestamps: true
});`,
    indexes: [
      { name: 'store_slug_unique', keys: { storeSlug: 1 }, options: { unique: true } },
      { name: 'vendor_geo_idx', keys: { geoPoint: '2dsphere' } },
      { name: 'vendor_division_rating', keys: { division: 1, rating: -1 } },
      { name: 'vendor_status_idx', keys: { status: 1, createdAt: -1 } }
    ],
    sampleDocument: {
      _id: "65cb8b90f1d2e345678902bc",
      userId: "65cb7a89f1d2e345678901ab",
      storeName: "Sonar Bangla Jamdani Heritage",
      storeSlug: "sonar-bangla-jamdani-heritage",
      ownerName: "Md. Rafiqul Islam",
      email: "rafiq@jamdaniheritage.bd",
      phone: "+8801819283746",
      division: "Dhaka",
      district: "Narayanganj",
      upazila: "Sonargaon",
      address: "Noagaon Handloom Village, Sonargaon, Narayanganj",
      geoPoint: { type: "Point", coordinates: [90.5982, 23.6493] },
      tradeLicenseNumber: "TRAD/DSCC/2023/89201",
      nidNumber: "1985269123485712",
      status: "approved",
      bKashMerchantNumber: "01819283746",
      rating: 4.9,
      reviewCount: 340,
      totalOrdersFulfilled: 890,
      totalSalesVolume: 4250000,
      createdAt: "2023-10-10T08:00:00.000Z"
    },
    aggregationPipelines: [
      {
        name: "Top Performing Vendors by District",
        description: "Returns top rated and highest earning artisan workshops grouped by district.",
        pipeline: [
          { $match: { status: "approved" } },
          { $group: {
              _id: "$district",
              topStores: { $push: { name: "$storeName", rating: "$rating", revenue: "$totalSalesVolume" } },
              avgDistrictRating: { $avg: "$rating" },
              totalRevenue: { $sum: "$totalSalesVolume" }
            }
          },
          { $sort: { totalRevenue: -1 } }
        ]
      }
    ]
  },

  products: {
    collectionName: 'products',
    description: 'Contains product catalog with bilingual titles (Bangla & English), specifications, multi-resolution image gallery, SKU inventory, and vendor references.',
    documentStructure: `
const ProductSpecSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. 'Fabric', 'Thread Count', 'Origin'
  value: { type: String, required: true } // e.g. '100% Pure Organic Cotton', '84 Count', 'Rupganj'
}, { _id: false });

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Product title is required'], trim: true, index: true },
  titleBn: { type: String, trim: true, index: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  description: { type: String, required: true },
  
  // Pricing & Currency (BDT ৳)
  price: { type: Number, required: [true, 'Price is required'], min: 0, index: true },
  originalPrice: { type: Number, min: 0 },
  discountPercent: { type: Number, default: 0, min: 0, max: 100 },
  currency: { type: String, default: 'BDT' },
  
  // Inventory & Logistics
  stock: { type: Number, required: true, min: 0, default: 0 },
  sku: { type: String, unique: true, sparse: true },
  weightInGrams: { type: Number, default: 500 },
  
  // Taxonomy
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
  categorySlug: { type: String, required: true, index: true },
  subCategory: { type: String, index: true },
  
  // Visual Media
  images: [{ type: String, required: true }],
  thumbnailUrl: { type: String },
  
  // Vendor Association & Denormalized Fast Fields
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true, index: true },
  vendorName: { type: String, required: true },
  vendorDistrict: { type: String, required: true, index: true },
  
  // Technical Specifications & Heritage Attributes
  specs: [ProductSpecSchema],
  tags: [{ type: String, index: true }], // ['jamdani', 'handloom', 'eid2025', 'dhaka-silk']
  
  // Badges & Promotion
  isFeatured: { type: Boolean, default: false, index: true },
  isFlashSale: { type: Boolean, default: false },
  isHandcrafted: { type: Boolean, default: true },
  badge: { type: String }, // 'GI Certified', 'Best Seller', 'Bestseller'
  
  // Real-time Aggregates
  rating: { type: Number, default: 0, min: 0, max: 5, index: true },
  reviewCount: { type: Number, default: 0 },
  salesCount: { type: Number, default: 0, index: true },
  
  status: { type: String, enum: ['active', 'out_of_stock', 'draft', 'archived'], default: 'active', index: true }
}, {
  timestamps: true
});`,
    indexes: [
      { name: 'product_search_text_idx', keys: { title: 'text', titleBn: 'text', description: 'text', tags: 'text' }, options: { weights: { title: 10, titleBn: 10, tags: 5, description: 1 } } },
      { name: 'cat_price_rating_idx', keys: { categorySlug: 1, price: 1, rating: -1 } },
      { name: 'vendor_products_idx', keys: { vendorId: 1, status: 1 } },
      { name: 'district_category_idx', keys: { vendorDistrict: 1, categorySlug: 1 } }
    ],
    sampleDocument: {
      _id: "65cb9c01f1d2e345678903cd",
      title: "Authentic Dhakai Jamdani Saree (84 Count Silk Cotton)",
      titleBn: "আসল ঢাকাই জামদানি শাড়ি (৮৪ কাউন্ট রেশম সুতি)",
      slug: "authentic-dhakai-jamdani-saree-84-count",
      description: "Hand-woven over 3 weeks by master weavers in Sonargaon using traditional geometric floral motifs.",
      price: 8500,
      originalPrice: 9500,
      discountPercent: 11,
      stock: 12,
      categorySlug: "traditional-fashion",
      images: [
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800",
        "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800"
      ],
      vendorId: "65cb8b90f1d2e345678902bc",
      vendorName: "Sonar Bangla Jamdani Heritage",
      vendorDistrict: "Narayanganj",
      specs: [
        { name: "Weave Style", value: "Dhakai Panna Hajar Motifs" },
        { name: "Thread Count", value: "84 Count Fine Cotton & Silk" },
        { name: "Care", value: "Dry Clean Only" }
      ],
      tags: ["jamdani", "saree", "narayanganj", "heritage", "handloom"],
      isFeatured: true,
      badge: "GI Certified Authentic",
      rating: 4.9,
      reviewCount: 142,
      salesCount: 320,
      status: "active"
    },
    aggregationPipelines: [
      {
        name: "Filter Products with Dynamic Facets",
        description: "Performs full-text search with faceted price distribution, rating filters, and district aggregates.",
        pipeline: [
          { $match: { status: "active" } },
          { $facet: {
              priceRanges: [
                { $bucket: {
                    groupBy: "$price",
                    boundaries: [0, 1000, 3000, 6000, 10000, 50000],
                    default: "Other",
                    output: { count: { $sum: 1 }, avgRating: { $avg: "$rating" } }
                  }
                }
              ],
              topCategories: [
                { $group: { _id: "$categorySlug", count: { $sum: 1 } } },
                { $sort: { count: -1 } }
              ]
            }
          }
        ]
      }
    ]
  },

  orders: {
    collectionName: 'orders',
    description: 'Tracks checkout items, snapshot customer delivery address, Bangladesh couriers (Pathao, RedX, Steadfast, eCourier), OTP verification, transaction IDs, and multi-vendor splits.',
    documentStructure: `
const OrderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  title: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  selectedVariant: { type: String },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true, index: true },
  vendorName: { type: String, required: true },
  vendorPayoutAmount: { type: Number, required: true },
  vendorPayoutStatus: { type: String, enum: ['pending', 'escrow', 'disbursed', 'refunded'], default: 'escrow' }
}, { _id: false });

const TrackingEventSchema = new mongoose.Schema({
  status: { 
    type: String, 
    enum: ['placed', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'cancelled', 'returned'], 
    required: true 
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  location: { type: String, required: true },
  courierName: { type: String },
  trackingCode: { type: String }
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true, index: true }, // e.g. 'BD-84920'
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  customerEmail: { type: String, required: true },
  
  // Snapshot Items
  items: [OrderItemSchema],
  
  // Snapshot Delivery Address at time of order
  deliveryAddress: {
    title: { type: String },
    receiverName: { type: String, required: true },
    phone: { type: String, required: true },
    division: { type: String, required: true, index: true },
    district: { type: String, required: true, index: true },
    upazila: { type: String, required: true },
    streetAddress: { type: String, required: true },
    landmark: { type: String }
  },
  
  // Payment Details
  paymentMethod: { type: String, enum: ['cod', 'bkash', 'nagad', 'card'], required: true, index: true },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending', index: true },
  transactionId: { type: String, sparse: true, index: true },
  
  // Financial Summary
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  appliedCoupon: { type: String },
  totalAmount: { type: Number, required: true },
  
  // Order Fulfillment
  status: { 
    type: String, 
    enum: ['placed', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'cancelled', 'returned'], 
    default: 'placed', 
    index: true 
  },
  
  // Courier & Dispatch
  courierDetails: {
    name: { type: String, enum: ['Pathao Courier', 'RedX Logistics', 'Steadfast Courier', 'Paperfly', 'eCourier', 'Local Rider'] },
    trackingId: { type: String, index: true },
    riderName: { type: String },
    riderPhone: { type: String },
    deliveryOtp: { type: String },
    estimatedDeliveryDate: { type: String }
  },
  
  trackingHistory: [TrackingEventSchema],
  customerNotes: { type: String },
  isReviewed: { type: Boolean, default: false }
}, {
  timestamps: true
});`,
    indexes: [
      { name: 'user_orders_date_idx', keys: { userId: 1, createdAt: -1 } },
      { name: 'order_number_unique', keys: { orderNumber: 1 }, options: { unique: true } },
      { name: 'order_status_created', keys: { status: 1, createdAt: -1 } },
      { name: 'vendor_order_lookup', keys: { 'items.vendorId': 1, status: 1 } },
      { name: 'courier_tracking_idx', keys: { 'courierDetails.trackingId': 1 } }
    ],
    sampleDocument: {
      _id: "65cbad02f1d2e345678904de",
      orderNumber: "BD-84920",
      userId: "65cb7a89f1d2e345678901ab",
      customerName: "Sadia Rahman",
      customerPhone: "+8801712345678",
      customerEmail: "sadia.rahman@example.com",
      items: [
        {
          productId: "65cb9c01f1d2e345678903cd",
          title: "Authentic Dhakai Jamdani Saree",
          price: 8500,
          quantity: 1,
          vendorId: "65cb8b90f1d2e345678902bc",
          vendorName: "Sonar Bangla Jamdani Heritage",
          vendorPayoutAmount: 8075,
          vendorPayoutStatus: "escrow"
        }
      ],
      deliveryAddress: {
        receiverName: "Sadia Rahman",
        phone: "+8801712345678",
        division: "Dhaka",
        district: "Dhaka",
        upazila: "Mirpur",
        streetAddress: "House 42, Road 11, Block D, Mirpur-12"
      },
      paymentMethod: "bkash",
      paymentStatus: "paid",
      transactionId: "BK9A8721XZ",
      subtotal: 8500,
      deliveryFee: 60,
      discount: 200,
      totalAmount: 8360,
      status: "out_for_delivery",
      courierDetails: {
        name: "Pathao Courier",
        trackingId: "PTH-89218-BD",
        riderName: "Md. Rasel Hossain",
        riderPhone: "+8801755998877",
        deliveryOtp: "7492"
      },
      createdAt: "2024-08-14T09:15:00.000Z"
    },
    aggregationPipelines: [
      {
        name: "Vendor Monthly Sales & Escrow Settlement",
        description: "Calculates total sales revenue, order fulfillment rates, and platform commission breakdown per vendor.",
        pipeline: [
          { $unwind: "$items" },
          { $match: { "items.vendorId": { $exists: true }, status: { $ne: "cancelled" } } },
          { $group: {
              _id: "$items.vendorId",
              totalRevenue: { $sum: "$items.price" },
              totalItemsSold: { $sum: "$items.quantity" },
              payoutDue: { $sum: "$items.vendorPayoutAmount" },
              ordersCount: { $sum: 1 }
            }
          },
          { $sort: { totalRevenue: -1 } }
        ]
      }
    ]
  },

  reviews: {
    collectionName: 'reviews',
    description: 'Stores verified purchaser feedback, 1-5 star ratings, reviewer district badge, attached unboxing photos, and helpfulness upvotes.',
    documentStructure: `
const ReviewSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
  
  // Denormalized user snapshot for fast rendering without populate overhead
  userName: { type: String, required: true },
  userAvatar: { type: String },
  userDistrict: { type: String, required: true },
  
  rating: { type: Number, required: true, min: 1, max: 5, index: true },
  comment: { type: String, required: [true, 'Review comment is required'], trim: true, maxlength: 1000 },
  images: [{ type: String }],
  
  verifiedPurchase: { type: Boolean, default: true, index: true },
  helpfulVotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  helpfulCount: { type: Number, default: 0 },
  
  vendorReply: {
    comment: { type: String },
    repliedAt: { type: Date }
  },
  
  status: { type: String, enum: ['published', 'flagged', 'hidden'], default: 'published', index: true }
}, {
  timestamps: true
});

// Composite unique constraint: One review per user per product
ReviewSchema.index({ productId: 1, userId: 1 }, { unique: true });`,
    indexes: [
      { name: 'product_user_unique_review', keys: { productId: 1, userId: 1 }, options: { unique: true } },
      { name: 'product_rating_idx', keys: { productId: 1, rating: -1, createdAt: -1 } },
      { name: 'user_reviews_idx', keys: { userId: 1 } }
    ],
    sampleDocument: {
      _id: "65cbae13f1d2e345678905ef",
      productId: "65cb9c01f1d2e345678903cd",
      userId: "65cb7a89f1d2e345678901ab",
      userName: "Sadia Rahman",
      userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120",
      userDistrict: "Dhaka",
      rating: 5,
      comment: "The Jamdani saree is stunning! The cotton thread is so soft and lightweight. Delivered in 24 hours via Pathao.",
      images: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600"],
      verifiedPurchase: true,
      helpfulCount: 24,
      status: "published",
      createdAt: "2024-08-15T14:30:00.000Z"
    },
    aggregationPipelines: [
      {
        name: "Product Rating Aggregator & Star Breakdown",
        description: "Calculates total star breakdown (5★, 4★, 3★, 2★, 1★) and weighted average rating for product page headers.",
        pipeline: [
          { $match: { productId: { $exists: true }, status: "published" } },
          { $group: {
              _id: "$productId",
              averageRating: { $avg: "$rating" },
              totalReviews: { $sum: 1 },
              star5: { $sum: { $cond: [{ $eq: ["$rating", 5] }, 1, 0] } },
              star4: { $sum: { $cond: [{ $eq: ["$rating", 4] }, 1, 0] } },
              star3: { $sum: { $cond: [{ $eq: ["$rating", 3] }, 1, 0] } },
              star2: { $sum: { $cond: [{ $eq: ["$rating", 2] }, 1, 0] } },
              star1: { $sum: { $cond: [{ $eq: ["$rating", 1] }, 1, 0] } }
            }
          }
        ]
      }
    ]
  }
};
