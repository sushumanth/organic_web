// ============================================================================
// Supabase Configuration
// ============================================================================
import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/database';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Use a safe fallback to avoid app crashes before real environment variables are configured.
const fallbackSupabaseUrl = 'https://demo.supabase.local';
const fallbackSupabaseAnonKey = 'demo-anon-key';

export const supabase = createClient<Database>(
  isSupabaseConfigured ? supabaseUrl : fallbackSupabaseUrl,
  isSupabaseConfigured ? supabaseAnonKey : fallbackSupabaseAnonKey
);

// Auth Helpers
export const signUp = async (email: string, password: string, name: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name },
    },
  });
  return { data, error };
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  
  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single();
    
  return profile;
};

// Product Helpers
export const getProducts = async (filters?: { category?: string; search?: string }) => {
  let query = supabase.from('products').select('*, category:categories(*)');
  
  if (filters?.category) {
    query = query.eq('category_id', filters.category);
  }
  
  if (filters?.search) {
    query = query.ilike('name', `%${filters.search}%`);
  }
  
  const { data, error } = await query.order('created_at', { ascending: false });
  return { data, error };
};

export const getProductBySlug = async (slug: string) => {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), reviews:reviews(*, user:users(name))')
    .eq('slug', slug)
    .single();
  return { data, error };
};

export const getCategories = async () => {
  const { data, error } = await supabase.from('categories').select('*').order('name');
  return { data, error };
};

// Order Helpers
export const createOrder = async (order: {
  user_id: string;
  total_price: number;
  items: { product_id: string; quantity: number; price: number }[];
}) => {
  const { data: orderData, error: orderError } = await (supabase
    .from('orders') as any)
    .insert({
      user_id: order.user_id,
      total_price: order.total_price,
      status: 'pending',
    })
    .select()
    .single();
    
  if (orderError) return { data: null, error: orderError };
  
  const orderItems = order.items.map(item => ({
    order_id: orderData?.id,
    product_id: item.product_id,
    quantity: item.quantity,
    price: item.price,
  }));
  
  const { error: itemsError } = await (supabase.from('order_items') as any).insert(orderItems);
  
  return { data: orderData, error: itemsError };
};

export const getUserOrders = async (userId: string) => {
  const { data, error } = await supabase
    .from('orders')
    .select('*, items:order_items(*, product:products(name, images))')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  return { data, error };
};

// Admin Helpers
export const createProduct = async (product: any) => {
  const { data, error } = await (supabase.from('products') as any).insert(product).select().single();
  return { data, error };
};

export const updateProduct = async (id: string, product: any) => {
  const { data, error } = await (supabase.from('products') as any).update(product).eq('id', id).select().single();
  return { data, error };
};

export const deleteProduct = async (id: string) => {
  const { error } = await (supabase.from('products') as any).delete().eq('id', id);
  return { error };
};

// Storage Helpers
export const uploadImage = async (bucket: string, path: string, file: File) => {
  const { error } = await supabase.storage.from(bucket).upload(path, file);
  if (error) return { data: null, error };
  
  const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(path);
  return { data: publicUrl, error: null };
};
