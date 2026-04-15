// ============================================================================
// Order Success Page Component
// ============================================================================
import { useEffect, useRef } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Package, Truck, Mail, Home, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface OrderReceipt {
  orderNumber: string;
  placedAt: number;
}

interface OrderSuccessState {
  fromCheckout?: boolean;
  orderNumber?: string;
  placedAt?: number;
}

const ORDER_RECEIPT_STORAGE_KEY = 'organic_harvest_last_order_receipt';

const readSavedReceipt = (): OrderReceipt | null => {
  try {
    const rawReceipt = sessionStorage.getItem(ORDER_RECEIPT_STORAGE_KEY);
    if (!rawReceipt) return null;

    const parsedReceipt = JSON.parse(rawReceipt) as Partial<OrderReceipt>;
    if (!parsedReceipt.orderNumber || !parsedReceipt.placedAt) return null;

    return {
      orderNumber: parsedReceipt.orderNumber,
      placedAt: parsedReceipt.placedAt,
    };
  } catch {
    return null;
  }
};

export default function OrderSuccessPage() {
  const location = useLocation();
  const { clearCart } = useCart();
  const hasFinalizedOrder = useRef(false);

  const state = (location.state || null) as OrderSuccessState | null;
  const receiptFromState = state?.fromCheckout && state.orderNumber
    ? {
        orderNumber: state.orderNumber,
        placedAt: state.placedAt || Date.now(),
      }
    : null;

  const receipt = receiptFromState || readSavedReceipt();

  useEffect(() => {
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;

    // Defensive reset in case a previous route left scrolling locked.
    document.documentElement.style.overflow = 'auto';
    document.body.style.overflow = 'auto';

    // Scroll to top on mount
    window.scrollTo(0, 0);

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, []);

  useEffect(() => {
    if (!receiptFromState || hasFinalizedOrder.current) return;

    hasFinalizedOrder.current = true;
    sessionStorage.setItem(ORDER_RECEIPT_STORAGE_KEY, JSON.stringify(receiptFromState));
    clearCart();
  }, [receiptFromState, clearCart]);

  if (!receipt) {
    return <Navigate to="/shop" replace />;
  }

  const orderNumber = receipt.orderNumber;

  return (
    <div className="min-h-screen bg-[#0D2818] pt-24 pb-24">
      <div className="w-full max-w-2xl px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-[#1a3a25] rounded-2xl p-8 lg:p-12 border border-[#2d5a2d] text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-12 h-12 text-white" />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC] mb-4"
          >
            Order Placed Successfully!
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-[#8FBC8F] mb-6"
          >
            Thank you for your order. We&apos;ve sent a confirmation email with your order details.
          </motion.p>

          {/* Order Number */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-[#0D2818] rounded-xl p-4 mb-8"
          >
            <p className="text-[#8FBC8F] text-sm mb-1">Order Number</p>
            <p className="text-[#C9A227] text-2xl font-bold font-mono">{orderNumber}</p>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid sm:grid-cols-3 gap-4 mb-8"
          >
            <div className="bg-[#0D2818] rounded-xl p-4">
              <Package className="w-8 h-8 text-[#C9A227] mx-auto mb-2" />
              <p className="text-[#F5F5DC] font-medium text-sm">Order Confirmed</p>
              <p className="text-[#8FBC8F] text-xs">We&apos;re preparing your items</p>
            </div>
            <div className="bg-[#0D2818] rounded-xl p-4">
              <Truck className="w-8 h-8 text-[#C9A227] mx-auto mb-2" />
              <p className="text-[#F5F5DC] font-medium text-sm">Shipping Soon</p>
              <p className="text-[#8FBC8F] text-xs">Delivery in 3-5 days</p>
            </div>
            <div className="bg-[#0D2818] rounded-xl p-4">
              <Mail className="w-8 h-8 text-[#C9A227] mx-auto mb-2" />
              <p className="text-[#F5F5DC] font-medium text-sm">Email Sent</p>
              <p className="text-[#8FBC8F] text-xs">Check your inbox</p>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 bg-[#C9A227] text-[#0D2818] px-8 py-4 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 border border-[#2d5a2d] text-[#F5F5DC] px-8 py-4 rounded-full font-semibold hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </Link>
          </motion.div>

          {/* Support */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-[#8FBC8F] text-sm mt-8"
          >
            Need help? Contact us at{' '}
            <a href="mailto:support@organicharvest.com" className="text-[#C9A227] hover:underline">
              support@organicharvest.com
            </a>
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
