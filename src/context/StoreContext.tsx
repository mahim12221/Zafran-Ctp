import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  CartItem,
  Order,
  OrderStatus,
  PaymentCard,
  PaymentMethod,
  Product,
  RegisterUserInput,
  Review,
  SavedMFSWallet,
  UserAddress,
  UserPreferences,
  UserProfile,
  UserRole,
  Vendor,
} from '../types';
import {
  INITIAL_CATEGORIES,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  INITIAL_USER_PROFILE,
  INITIAL_USERS,
  INITIAL_VENDORS,
} from '../data/initialData';
import { calculateDeliveryFee } from '../data/bangladeshGeo';

interface StoreContextType {
  // Products & Categories
  products: Product[];
  categories: typeof INITIAL_CATEGORIES;
  selectedCategory: string | null;
  setSelectedCategory: (catId: string | null) => void;
  selectedDivision: string;
  setSelectedDivision: (division: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedDivisionFilter: string;
  setSelectedDivisionFilter: (division: string) => void;
  selectedPriceRange: [number, number];
  setSelectedPriceRange: (range: [number, number]) => void;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';
  setSortBy: (sort: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest') => void;

  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  appliedCoupon: string | null;
  couponDiscount: number;
  addToCart: (product: Product, quantity?: number, variant?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  // Orders & Tracking
  orders: Order[];
  currentTrackingOrder: Order | null;
  trackOrderById: (orderIdOrNumber: string) => Order | null;
  placeOrder: (details: {
    address: UserAddress;
    paymentMethod: PaymentMethod;
    transactionId?: string;
    notes?: string;
  }) => Order;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus, note?: string) => void;

  // Vendors
  vendors: Vendor[];
  currentVendor: Vendor | null;
  registerVendor: (data: Omit<Vendor, 'id' | 'status' | 'rating' | 'reviewCount' | 'totalSales' | 'revenue' | 'joinedDate'>) => Vendor;
  approveVendor: (vendorId: string) => void;
  rejectVendor: (vendorId: string, reason: string) => void;

  // Reviews
  reviews: Review[];
  getProductReviews: (productId: string) => Review[];
  addReview: (data: Omit<Review, 'id' | 'date' | 'helpfulCount' | 'verifiedPurchase'>) => void;
  markReviewHelpful: (reviewId: string) => void;

  // Product Management (Admin / Vendor)
  addProduct: (productData: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewCount'>) => Product;
  updateProduct: (productId: string, data: Partial<Product>) => void;
  deleteProduct: (productId: string) => void;

  // Authentication & Users System
  users: UserProfile[];
  userProfile: UserProfile;
  isAuthenticated: boolean;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  login: (emailOrPhone: string, password?: string) => { success: boolean; message: string; user?: UserProfile };
  register: (userData: RegisterUserInput) => { success: boolean; message: string; user?: UserProfile };
  logout: () => void;
  switchUser: (userId: string) => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  updatePreferences: (preferences: Partial<UserPreferences>) => void;
  addAddress: (address: Omit<UserAddress, 'id'>) => void;
  updateAddress: (addressId: string, address: Partial<UserAddress>) => void;
  deleteAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;
  addPaymentCard: (card: Omit<PaymentCard, 'id'>) => void;
  deletePaymentCard: (cardId: string) => void;
  addSavedMFS: (mfs: Omit<SavedMFSWallet, 'id'>) => void;
  deleteSavedMFS: (mfsId: string) => void;

  // Active View / Modals
  activeModal:
    | null
    | 'product-details'
    | 'cart-drawer'
    | 'checkout'
    | 'payment-gateway'
    | 'order-tracking'
    | 'review'
    | 'user-profile'
    | 'auth-modal'
    | 'vendor-register'
    | 'vendor-dashboard'
    | 'admin-panel'
    | 'mongo-schema'
    | 'quick-guide';
  setActiveModal: (modal: any) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  selectedOrderForTracking: Order | null;
  setSelectedOrderForTracking: (order: Order | null) => void;
  selectedProductForReview: Product | null;
  setSelectedProductForReview: (product: Product | null) => void;

  // Currency Formatter
  formatBDT: (amount: number) => string;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load from local storage or initial seed
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('zafran_tech_products_v2');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [vendors, setVendors] = useState<Vendor[]>(() => {
    const saved = localStorage.getItem('zafran_tech_vendors_v2');
    return saved ? JSON.parse(saved) : INITIAL_VENDORS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('zafran_tech_reviews_v2');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('zafran_tech_orders_v2');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [users, setUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('zafran_tech_users_list_v2');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('zafran_tech_user_v2');
    return saved ? JSON.parse(saved) : INITIAL_USER_PROFILE;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem('zafran_tech_is_auth_v2');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [activeRole, setActiveRole] = useState<UserRole>(userProfile.role || 'customer');
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('zafran_tech_cart_v2');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('zafran_tech_wishlist_v2');
    return saved ? JSON.parse(saved) : ['p_iphone_15_pro_max', 'p_sony_wh1000xm5'];
  });

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDivisionFilter, setSelectedDivisionFilter] = useState<string>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<[number, number]>([0, 300000]);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating' | 'newest'>('featured');

  // Coupon state
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponDiscount, setCouponDiscount] = useState<number>(0);

  // Modals & Navigation state
  const [activeModal, setActiveModal] = useState<any>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedOrderForTracking, setSelectedOrderForTracking] = useState<Order | null>(null);
  const [selectedProductForReview, setSelectedProductForReview] = useState<Product | null>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('zafran_tech_products_v2', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('zafran_tech_vendors_v2', JSON.stringify(vendors));
  }, [vendors]);

  useEffect(() => {
    localStorage.setItem('zafran_tech_reviews_v2', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('zafran_tech_orders_v2', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('zafran_tech_users_list_v2', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('zafran_tech_user_v2', JSON.stringify(userProfile));
    setActiveRole(userProfile.role);
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('zafran_tech_is_auth_v2', JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('zafran_tech_cart_v2', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('zafran_tech_wishlist_v2', JSON.stringify(wishlist));
  }, [wishlist]);

  // Current vendor object if role is vendor
  const currentVendor = vendors.find((v) => v.id === userProfile.vendorId) || vendors[0];

  // Helper format BDT
  const formatBDT = (amount: number) => {
    return `৳ ${Math.round(amount).toLocaleString('en-BD')}`;
  };

  // Auth Handlers
  const login = (emailOrPhone: string, password?: string) => {
    const clean = emailOrPhone.trim().toLowerCase();
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === clean ||
        u.phone.replace(/[\s-]/g, '') === clean.replace(/[\s-]/g, '')
    );

    if (found) {
      setUserProfile(found);
      setIsAuthenticated(true);
      setActiveRole(found.role);
      return { success: true, message: `Welcome back, ${found.name}!`, user: found };
    }

    // If not found in seed, create account on the fly or prompt
    return {
      success: false,
      message: 'No account found with this email or phone number. Please register.',
    };
  };

  const register = (input: RegisterUserInput) => {
    const existing = users.find(
      (u) =>
        u.email.toLowerCase() === input.email.trim().toLowerCase() ||
        u.phone.replace(/[\s-]/g, '') === input.phone.trim().replace(/[\s-]/g, '')
    );

    if (existing) {
      return {
        success: false,
        message: 'An account with this email or mobile number already exists. Please log in.',
      };
    }

    const division = input.division || 'Dhaka';
    const district = input.district || 'Dhaka';
    const upazila = input.upazila || 'Mirpur';
    const street = input.streetAddress || 'House 12, Road 4';

    const defaultAddress: UserAddress = {
      id: `addr_${Date.now()}`,
      title: 'Home Address',
      receiverName: input.name,
      phone: input.phone,
      division,
      district,
      upazila,
      streetAddress: street,
      isDefault: true,
    };

    const newUser: UserProfile = {
      id: `u_${Date.now()}`,
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      phone: input.phone.trim(),
      password: input.password || 'password123',
      role: input.role || 'customer',
      gender: input.gender || 'prefer_not_to_say',
      division,
      district,
      upazila,
      avatarUrl:
        input.avatarUrl ||
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      joinedDate: new Date().toISOString().split('T')[0],
      loyaltyPoints: 100, // Welcome gift points
      addresses: [defaultAddress],
      savedCards: [],
      savedMFS: [
        {
          id: `mfs_${Date.now()}`,
          provider: 'bkash',
          accountNumber: input.phone.replace('+88', '').trim(),
          accountName: `${input.name.split(' ')[0]}'s bKash`,
          isDefault: true,
        },
      ],
      preferences: {
        language: input.language || 'bn',
        currency: 'BDT',
        smsNotifications: true,
        emailNotifications: true,
        whatsappUpdates: true,
        bKashCashbackAlerts: true,
        defaultPaymentMethod: 'bkash',
      },
    };

    setUsers((prev) => [newUser, ...prev]);
    setUserProfile(newUser);
    setIsAuthenticated(true);
    setActiveRole(newUser.role);

    return {
      success: true,
      message: `Registration successful! Welcome to Zafran, ${newUser.name}. 100 Reward Points added.`,
      user: newUser,
    };
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const switchUser = (userId: string) => {
    const found = users.find((u) => u.id === userId);
    if (found) {
      setUserProfile(found);
      setIsAuthenticated(true);
      setActiveRole(found.role);
    }
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    setUserProfile((prev) => {
      const updated = { ...prev, ...data };
      setUsers((allUsers) =>
        allUsers.map((u) => (u.id === prev.id ? updated : u))
      );
      return updated;
    });
  };

  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    setUserProfile((prev) => {
      const updated = {
        ...prev,
        preferences: {
          ...prev.preferences,
          ...prefs,
        },
      };
      setUsers((allUsers) =>
        allUsers.map((u) => (u.id === prev.id ? updated : u))
      );
      return updated;
    });
  };

  // Cart Handlers
  const addToCart = (product: Product, quantity = 1, variant?: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id && item.selectedVariant === variant);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedVariant === variant
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, selectedVariant: variant }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setCouponDiscount(0);
  };

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'BDMARKET10' || clean === 'EIDMUBARAK') {
      const discount = Math.round(cartSubtotal * 0.1);
      setAppliedCoupon(clean);
      setCouponDiscount(discount);
      return { success: true, message: '🎉 10% Discount applied successfully!' };
    } else if (clean === 'DESHI500' && cartSubtotal >= 2000) {
      setAppliedCoupon(clean);
      setCouponDiscount(500);
      return { success: true, message: '🎉 ৳500 flat discount applied!' };
    } else {
      return { success: false, message: 'Invalid coupon code. Try BDMARKET10 or EIDMUBARAK' };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscount(0);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  // Place Order
  const placeOrder = (details: {
    address: UserAddress;
    paymentMethod: PaymentMethod;
    transactionId?: string;
    notes?: string;
  }): Order => {
    const deliveryInfo = calculateDeliveryFee(details.address.district);
    const orderNumber = `BD-${Math.floor(10000 + Math.random() * 90000)}`;
    const now = new Date();
    const dateString = now.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

    const courierList: Array<'Pathao Courier' | 'RedX Logistics' | 'Steadfast Courier' | 'Paperfly'> = [
      'Pathao Courier',
      'RedX Logistics',
      'Steadfast Courier',
      'Paperfly',
    ];
    const assignedCourier = courierList[Math.floor(Math.random() * courierList.length)];
    const trackingCode = `${assignedCourier.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}-BD`;
    const otpCode = `${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      orderNumber,
      userId: userProfile.id,
      customerName: details.address.receiverName || userProfile.name,
      customerPhone: details.address.phone || userProfile.phone,
      customerEmail: userProfile.email,
      items: [...cart],
      deliveryAddress: details.address,
      paymentMethod: details.paymentMethod,
      paymentStatus: details.paymentMethod === 'cod' ? 'pending' : 'paid',
      transactionId: details.transactionId || (details.paymentMethod !== 'cod' ? `TXN${Math.floor(10000000 + Math.random() * 90000000)}` : undefined),
      subtotal: cartSubtotal,
      deliveryFee: deliveryInfo.fee,
      discount: couponDiscount,
      totalAmount: Math.max(0, cartSubtotal + deliveryInfo.fee - couponDiscount),
      status: 'placed',
      trackingHistory: [
        {
          status: 'placed',
          title: 'Order Placed Successfully',
          description: `Order received via ${details.paymentMethod.toUpperCase()}. Payment ${details.paymentMethod === 'cod' ? 'will be collected at doorstep.' : 'verified online.'}`,
          timestamp: dateString,
          location: `${details.address.district}, Bangladesh`,
        },
      ],
      courierDetails: {
        name: assignedCourier,
        trackingId: trackingCode,
        riderName: 'Md. Al-Amin Sheikh',
        riderPhone: '+88017' + Math.floor(10000000 + Math.random() * 90000000),
        deliveryOtp: otpCode,
        estimatedDeliveryDate: deliveryInfo.estimatedDays,
      },
      orderDate: dateString,
      notes: details.notes,
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Reward points for order
    updateProfile({
      loyaltyPoints: (userProfile.loyaltyPoints || 0) + Math.floor(newOrder.totalAmount / 100),
    });

    // Update vendor total sales & stock
    cart.forEach((item) => {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === item.product.id ? { ...p, stock: Math.max(0, p.stock - item.quantity) } : p
        )
      );
      setVendors((prev) =>
        prev.map((v) =>
          v.id === item.product.vendorId
            ? {
                ...v,
                totalSales: v.totalSales + item.quantity,
                revenue: v.revenue + item.product.price * item.quantity,
              }
            : v
        )
      );
    });

    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus, note?: string) => {
    const now = new Date();
    const dateString = now.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

    const statusDescriptions: Record<OrderStatus, { title: string; desc: string }> = {
      placed: { title: 'Order Received', desc: 'Order logged into marketplace dispatch system.' },
      confirmed: { title: 'Vendor Confirmed', desc: 'Vendor confirmed product availability and batch check.' },
      processing: { title: 'Order Packed', desc: 'Product inspected, packaged in protective wrap with invoice.' },
      shipped: { title: 'Handed Over to Courier', desc: 'Package sorted and in transit via express dispatch hub.' },
      out_for_delivery: { title: 'Out for Delivery', desc: 'Rider is on the way with your package to the given address.' },
      delivered: { title: 'Order Delivered', desc: 'Package delivered to recipient successfully. Thank you for shopping local!' },
      cancelled: { title: 'Order Cancelled', desc: note || 'Order was cancelled by customer/vendor.' },
    };

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const updatedHistory = [
            ...ord.trackingHistory,
            {
              status: newStatus,
              title: statusDescriptions[newStatus].title,
              description: note || statusDescriptions[newStatus].desc,
              timestamp: dateString,
              location: `${ord.deliveryAddress.district} Delivery Hub`,
              courierName: ord.courierDetails.name,
              trackingCode: ord.courierDetails.trackingId,
            },
          ];
          return {
            ...ord,
            status: newStatus,
            paymentStatus: newStatus === 'delivered' ? 'paid' : ord.paymentStatus,
            trackingHistory: updatedHistory,
          };
        }
        return ord;
      })
    );
  };

  const trackOrderById = (query: string): Order | null => {
    const clean = query.trim().toLowerCase();
    const found = orders.find(
      (o) =>
        o.id.toLowerCase() === clean ||
        o.orderNumber.toLowerCase() === clean ||
        o.courierDetails.trackingId.toLowerCase() === clean
    );
    return found || null;
  };

  // Vendor Actions
  const registerVendor = (data: Omit<Vendor, 'id' | 'status' | 'rating' | 'reviewCount' | 'totalSales' | 'revenue' | 'joinedDate'>): Vendor => {
    const newVendor: Vendor = {
      ...data,
      id: `v_${Date.now()}`,
      status: 'pending',
      rating: 0,
      reviewCount: 0,
      totalSales: 0,
      revenue: 0,
      joinedDate: new Date().toISOString().split('T')[0],
      bannerUrl: data.bannerUrl || 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1200&auto=format&fit=crop&q=80',
      logoUrl: data.logoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    };
    setVendors((prev) => [newVendor, ...prev]);
    return newVendor;
  };

  const approveVendor = (vendorId: string) => {
    setVendors((prev) =>
      prev.map((v) => (v.id === vendorId ? { ...v, status: 'approved', rejectionReason: undefined } : v))
    );
  };

  const rejectVendor = (vendorId: string, reason: string) => {
    setVendors((prev) =>
      prev.map((v) => (v.id === vendorId ? { ...v, status: 'rejected', rejectionReason: reason } : v))
    );
  };

  // Review Actions
  const getProductReviews = (productId: string) => {
    return reviews.filter((r) => r.productId === productId);
  };

  const addReview = (data: Omit<Review, 'id' | 'date' | 'helpfulCount' | 'verifiedPurchase'>) => {
    const now = new Date().toISOString().split('T')[0];
    const newReview: Review = {
      ...data,
      id: `rev_${Date.now()}`,
      date: now,
      helpfulCount: 0,
      verifiedPurchase: true,
    };
    setReviews((prev) => [newReview, ...prev]);

    // Recalculate product rating
    const currentProdReviews = [...getProductReviews(data.productId), newReview];
    const avgRating =
      currentProdReviews.reduce((sum, r) => sum + r.rating, 0) / currentProdReviews.length;
    const roundedRating = Math.round(avgRating * 10) / 10;

    setProducts((prev) =>
      prev.map((p) =>
        p.id === data.productId
          ? {
              ...p,
              rating: roundedRating,
              reviewCount: currentProdReviews.length,
            }
          : p
      )
    );
  };

  const markReviewHelpful = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
  };

  // Product Management
  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewCount'>): Product => {
    const newProduct: Product = {
      ...productData,
      id: `p_${Date.now()}`,
      rating: 5.0,
      reviewCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (productId: string, data: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...data } : p))
    );
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  // Address & Payment Handlers
  const addAddress = (address: Omit<UserAddress, 'id'>) => {
    const newAddr: UserAddress = {
      ...address,
      id: `addr_${Date.now()}`,
    };
    setUserProfile((prev) => {
      const updatedAddresses = address.isDefault
        ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
        : [...prev.addresses];
      const updatedProfile = {
        ...prev,
        addresses: [...updatedAddresses, newAddr],
      };
      setUsers((allUsers) =>
        allUsers.map((u) => (u.id === prev.id ? updatedProfile : u))
      );
      return updatedProfile;
    });
  };

  const updateAddress = (addressId: string, data: Partial<UserAddress>) => {
    setUserProfile((prev) => {
      const updatedAddresses = prev.addresses.map((a) =>
        a.id === addressId ? { ...a, ...data } : a
      );
      const updatedProfile = {
        ...prev,
        addresses: updatedAddresses,
      };
      setUsers((allUsers) =>
        allUsers.map((u) => (u.id === prev.id ? updatedProfile : u))
      );
      return updatedProfile;
    });
  };

  const deleteAddress = (addressId: string) => {
    setUserProfile((prev) => {
      const filtered = prev.addresses.filter((a) => a.id !== addressId);
      const updatedProfile = {
        ...prev,
        addresses: filtered,
      };
      setUsers((allUsers) =>
        allUsers.map((u) => (u.id === prev.id ? updatedProfile : u))
      );
      return updatedProfile;
    });
  };

  const setDefaultAddress = (addressId: string) => {
    setUserProfile((prev) => {
      const updated = prev.addresses.map((a) => ({ ...a, isDefault: a.id === addressId }));
      const updatedProfile = {
        ...prev,
        addresses: updated,
      };
      setUsers((allUsers) =>
        allUsers.map((u) => (u.id === prev.id ? updatedProfile : u))
      );
      return updatedProfile;
    });
  };

  const addPaymentCard = (card: Omit<PaymentCard, 'id'>) => {
    const newCard: PaymentCard = {
      ...card,
      id: `card_${Date.now()}`,
    };
    setUserProfile((prev) => {
      const updatedCards = card.isDefault
        ? [...prev.savedCards.map((c) => ({ ...c, isDefault: false })), newCard]
        : [...prev.savedCards, newCard];
      const updatedProfile = {
        ...prev,
        savedCards: updatedCards,
      };
      setUsers((allUsers) =>
        allUsers.map((u) => (u.id === prev.id ? updatedProfile : u))
      );
      return updatedProfile;
    });
  };

  const deletePaymentCard = (cardId: string) => {
    setUserProfile((prev) => {
      const updatedProfile = {
        ...prev,
        savedCards: prev.savedCards.filter((c) => c.id !== cardId),
      };
      setUsers((allUsers) =>
        allUsers.map((u) => (u.id === prev.id ? updatedProfile : u))
      );
      return updatedProfile;
    });
  };

  const addSavedMFS = (mfs: Omit<SavedMFSWallet, 'id'>) => {
    const newMFS: SavedMFSWallet = {
      ...mfs,
      id: `mfs_${Date.now()}`,
    };
    setUserProfile((prev) => {
      const existing = prev.savedMFS || [];
      const updatedMFS = mfs.isDefault
        ? [...existing.map((m) => ({ ...m, isDefault: false })), newMFS]
        : [...existing, newMFS];
      const updatedProfile = {
        ...prev,
        savedMFS: updatedMFS,
      };
      setUsers((allUsers) =>
        allUsers.map((u) => (u.id === prev.id ? updatedProfile : u))
      );
      return updatedProfile;
    });
  };

  const deleteSavedMFS = (mfsId: string) => {
    setUserProfile((prev) => {
      const existing = prev.savedMFS || [];
      const updatedProfile = {
        ...prev,
        savedMFS: existing.filter((m) => m.id !== mfsId),
      };
      setUsers((allUsers) =>
        allUsers.map((u) => (u.id === prev.id ? updatedProfile : u))
      );
      return updatedProfile;
    });
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories: INITIAL_CATEGORIES,
        selectedCategory,
        setSelectedCategory,
        selectedDivision,
        setSelectedDivision,
        searchQuery,
        setSearchQuery,
        selectedDivisionFilter,
        setSelectedDivisionFilter,
        selectedPriceRange,
        setSelectedPriceRange,
        sortBy,
        setSortBy,
        cart,
        cartCount,
        cartSubtotal,
        appliedCoupon,
        couponDiscount,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        wishlist,
        toggleWishlist,
        orders,
        currentTrackingOrder: selectedOrderForTracking,
        trackOrderById,
        placeOrder,
        updateOrderStatus,
        vendors,
        currentVendor,
        registerVendor,
        approveVendor,
        rejectVendor,
        reviews,
        getProductReviews,
        addReview,
        markReviewHelpful,
        addProduct,
        updateProduct,
        deleteProduct,
        users,
        userProfile,
        isAuthenticated,
        activeRole,
        setActiveRole,
        login,
        register,
        logout,
        switchUser,
        updateProfile,
        updatePreferences,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        addPaymentCard,
        deletePaymentCard,
        addSavedMFS,
        deleteSavedMFS,
        activeModal,
        setActiveModal,
        selectedProduct,
        setSelectedProduct,
        selectedOrderForTracking,
        setSelectedOrderForTracking,
        selectedProductForReview,
        setSelectedProductForReview,
        formatBDT,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
