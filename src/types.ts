export type CategoryCode = 'notebooks' | 'keyboards' | 'mice' | 'phones' | 'tablets' | 'robots';

export interface Product {
  id: string;
  name: string;
  category: CategoryCode;
  brand: string;
  description: string;
  price: number; // in UZS (Uzbek Soums)
  originalPrice?: number;
  discount?: number; // percentage
  rating: number;
  reviewsCount: number;
  image: string;
  specs: Record<string, string>;
  stock: number;
  isFeatured?: boolean;
  isHot?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: string;
  status: 'Kutilmoqda' | 'Tasdiqlandi' | 'Yo\'lda' | 'Yetkazildi';
  shippingAddress: {
    fullName: string;
    phone: string;
    city: string;
    address: string;
  };
}

export interface UserProfile {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  balance: number; // For demo purpose
  loyaltyPoints: number;
  couponCode: string;
  savedCards: Array<{
    id: string;
    type: 'click' | 'payme' | 'uzcard' | 'humo' | 'visa' | 'mastercard';
    cardNumber: string;
    holder: string;
    expiry: string;
  }>;
}
