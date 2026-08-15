export type UserRole = 'customer' | 'vendor' | 'admin';

export interface UserAddress {
  id: string;
  title: string; // e.g. 'Home', 'Office', 'Village House'
  receiverName: string;
  phone: string;
  division: string;
  district: string;
  upazila: string;
  streetAddress: string;
  landmark?: string;
  postalCode?: string;
  isDefault: boolean;
  latitude?: number;
  longitude?: number;
}

export interface PaymentCard {
  id: string;
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  brand: 'visa' | 'mastercard' | 'amex';
  isDefault: boolean;
}

export interface SavedMFSWallet {
  id: string;
  provider: 'bkash' | 'nagad' | 'rocket';
  accountNumber: string;
  accountName?: string;
  isDefault: boolean;
}

export interface UserPreferences {
  language: 'en' | 'bn';
  currency: 'BDT';
  smsNotifications: boolean;
  emailNotifications: boolean;
  whatsappUpdates: boolean;
  bKashCashbackAlerts: boolean;
  defaultPaymentMethod?: PaymentMethod;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  role: UserRole;
  avatarUrl?: string;
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  dateOfBirth?: string;
  division?: string;
  district?: string;
  upazila?: string;
  bio?: string;
  addresses: UserAddress[];
  savedCards: PaymentCard[];
  savedMFS?: SavedMFSWallet[];
  preferences: UserPreferences;
  vendorId?: string; // If registered as vendor
  loyaltyPoints?: number;
  joinedDate?: string;
}

export interface RegisterUserInput {
  name: string;
  email: string;
  phone: string;
  password?: string;
  role?: UserRole;
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  division?: string;
  district?: string;
  upazila?: string;
  streetAddress?: string;
  avatarUrl?: string;
  language?: 'en' | 'bn';
}

export type VendorStatus = 'pending' | 'approved' | 'rejected';

export interface Vendor {
  id: string;
  storeName: string;
  ownerName: string;
  email: string;
  phone: string;
  division: string;
  district: string;
  upazila: string;
  address: string;
  tradeLicenseNumber: string;
  nidNumber: string;
  status: VendorStatus;
  rating: number;
  reviewCount: number;
  totalSales: number;
  revenue: number;
  joinedDate: string;
  bannerUrl: string;
  logoUrl: string;
  description: string;
  bKashMerchantNumber?: string;
  bankAccountDetails?: {
    bankName: string;
    accountName: string;
    accountNumber: string;
    branchName: string;
    routingNumber: string;
  };
  rejectionReason?: string;
}

export interface ProductSpec {
  name: string;
  value: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  userDistrict?: string;
  rating: number;
  comment: string;
  images?: string[];
  date: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
}

export interface Product {
  id: string;
  title: string;
  titleBn?: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  stock: number;
  category: string;
  subCategory?: string;
  images: string[];
  rating: number;
  reviewCount: number;
  vendorId: string;
  vendorName: string;
  vendorDistrict: string;
  vendorRating: number;
  specs: ProductSpec[];
  tags: string[];
  isFeatured?: boolean;
  isFlashSale?: boolean;
  badge?: string;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export type OrderStatus =
  | 'placed'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface TrackingEvent {
  status: OrderStatus;
  title: string;
  description: string;
  timestamp: string;
  location: string;
  courierName?: string;
  trackingCode?: string;
}

export interface CourierDetails {
  name: 'Pathao Courier' | 'RedX Logistics' | 'Steadfast Courier' | 'Paperfly' | 'eCourier' | 'Local Rider';
  trackingId: string;
  riderName?: string;
  riderPhone?: string;
  deliveryOtp?: string;
  estimatedDeliveryDate: string;
}

export type PaymentMethod = 'cod' | 'bkash' | 'nagad' | 'card';

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  items: CartItem[];
  deliveryAddress: UserAddress;
  paymentMethod: PaymentMethod;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  transactionId?: string;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  totalAmount: number;
  status: OrderStatus;
  trackingHistory: TrackingEvent[];
  courierDetails: CourierDetails;
  orderDate: string;
  notes?: string;
}

export interface Category {
  id: string;
  name: string;
  nameBn: string;
  iconName: string;
  image: string;
  itemCount: number;
}
