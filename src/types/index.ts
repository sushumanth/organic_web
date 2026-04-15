// ============================================================================
// Type Definitions for Organic Food E-commerce
// ============================================================================

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  created_at?: string;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
  description?: string;
  created_at?: string;
}

// Product Types
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description?: string;
  price: number;
  original_price?: number;
  category_id: string;
  category?: Category;
  images: string[];
  stock: number;
  benefits?: string[];
  ingredients?: string[];
  weight?: string;
  is_bestseller?: boolean;
  is_featured?: boolean;
  rating?: number;
  review_count?: number;
  created_at?: string;
  updated_at?: string;
}

// Cart Types
export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// Order Types
export interface OrderItem {
  id?: string;
  order_id?: string;
  product_id: string;
  product?: Product;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  user_id: string;
  user?: User;
  items: OrderItem[];
  total_price: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shipping_address?: Address;
  created_at?: string;
  updated_at?: string;
}

// Address Type
export interface Address {
  id?: string;
  user_id?: string;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

// Review Type
export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  user?: User;
  rating: number;
  comment: string;
  created_at?: string;
}

// Testimonial Type
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar?: string;
  rating: number;
  comment: string;
  created_at?: string;
}

// Newsletter Type
export interface NewsletterSubscriber {
  id?: string;
  email: string;
  subscribed_at?: string;
}

// Contact Form Type
export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  created_at?: string;
}

// Filter Types
export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'price_asc' | 'price_desc' | 'popularity' | 'newest';
  search?: string;
}

// Admin Types
export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalProducts: number;
  totalCustomers: number;
  recentOrders: Order[];
}
