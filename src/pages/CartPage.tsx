// ============================================================================
// Cart Page Component
// ============================================================================
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Minus, 
  Plus, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  Truck, 
  Shield,
  Package
} from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '../contexts/CartContext';

export default function CartPage() {
  const { items, total, itemCount, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'ORGANIC20') {
      setDiscount(total * 0.2);
      toast.success('Coupon applied! You saved 20%');
    } else {
      toast.error('Invalid coupon code');
    }
  };

  const subtotal = total;
  const shipping = subtotal > 999 ? 0 : 99;
  const finalTotal = subtotal + shipping - discount;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#0D2818] pt-24 pb-16 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center px-4"
        >
          <div className="w-24 h-24 bg-[#1a3a25] rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-[#8FBC8F]" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-[#F5F5DC] mb-4">Your Cart is Empty</h1>
          <p className="text-[#8FBC8F] mb-8 max-w-md mx-auto">
            Looks like you haven&apos;t added anything to your cart yet. Explore our organic products and start shopping!
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#C9A227] text-[#0D2818] px-8 py-4 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors"
          >
            Start Shopping
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D2818] pt-24 pb-16">
      <div className="px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC]">Shopping Cart</h1>
            <p className="text-[#8FBC8F] mt-2">{itemCount} item{itemCount !== 1 ? 's' : ''} in your cart</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 space-y-4"
            >
              {items.map((item, index) => (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="bg-[#1a3a25] rounded-2xl p-4 border border-[#2d5a2d] flex flex-col sm:flex-row gap-4"
                >
                  {/* Product Image */}
                  <Link to={`/product/${item.product.slug}`} className="flex-shrink-0">
                    <div className="w-full sm:w-24 h-24 bg-[#0D2818] rounded-xl overflow-hidden">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&h=100&fit=crop';
                        }}
                      />
                    </div>
                  </Link>

                  {/* Product Details */}
                  <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <Link to={`/product/${item.product.slug}`}>
                        <h3 className="text-[#F5F5DC] font-semibold hover:text-[#C9A227] transition-colors">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-[#8FBC8F] text-sm">{item.product.weight}</p>
                      <p className="text-[#C9A227] font-semibold mt-1">
                        ₹{item.product.price.toLocaleString('en-IN')}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-[#2d5a2d] rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-10 h-10 flex items-center justify-center text-[#8FBC8F] hover:text-[#F5F5DC] hover:bg-[#0D2818] transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center text-[#F5F5DC] font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center text-[#8FBC8F] hover:text-[#F5F5DC] hover:bg-[#0D2818] transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Item Total */}
                      <p className="text-[#F5F5DC] font-semibold min-w-[80px] text-right">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </p>

                      {/* Remove Button */}
                      <button
                        onClick={() => {
                          removeFromCart(item.product.id);
                          toast.success(`${item.product.name} removed from cart`);
                        }}
                        className="w-10 h-10 flex items-center justify-center text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Clear Cart Button */}
              <button
                onClick={() => {
                  clearCart();
                  toast.success('Cart cleared');
                }}
                className="text-[#8FBC8F] hover:text-red-400 text-sm flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Clear Cart
              </button>
            </motion.div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="bg-[#1a3a25] rounded-2xl p-6 border border-[#2d5a2d] sticky top-24">
                <h2 className="text-xl font-serif font-bold text-[#F5F5DC] mb-6">Order Summary</h2>

                {/* Coupon Code */}
                <div className="mb-6">
                  <label className="text-[#8FBC8F] text-sm mb-2 block">Have a coupon?</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-2 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227] text-sm uppercase"
                    />
                    <button
                      onClick={handleApplyCoupon}
                      className="bg-[#C9A227] text-[#0D2818] px-4 py-2 rounded-lg font-medium hover:bg-[#d4b43a] transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  <p className="text-[#8FBC8F] text-xs mt-2">Try code: ORGANIC20</p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-[#8FBC8F]">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[#8FBC8F]">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span>-₹{discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="border-t border-[#2d5a2d] pt-3">
                    <div className="flex justify-between text-[#F5F5DC] font-semibold text-lg">
                      <span>Total</span>
                      <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full flex items-center justify-center gap-2 bg-[#C9A227] text-[#0D2818] px-8 py-4 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors mb-4"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5" />
                </button>

                <Link
                  to="/shop"
                  className="w-full flex items-center justify-center gap-2 border border-[#2d5a2d] text-[#8FBC8F] px-8 py-3 rounded-full font-medium hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
                >
                  Continue Shopping
                </Link>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-[#2d5a2d]">
                  <div className="text-center">
                    <Truck className="w-5 h-5 text-[#C9A227] mx-auto mb-1" />
                    <p className="text-[#8FBC8F] text-xs">Free Shipping<br/>over ₹999</p>
                  </div>
                  <div className="text-center">
                    <Shield className="w-5 h-5 text-[#C9A227] mx-auto mb-1" />
                    <p className="text-[#8FBC8F] text-xs">Secure<br/>Payment</p>
                  </div>
                  <div className="text-center">
                    <Package className="w-5 h-5 text-[#C9A227] mx-auto mb-1" />
                    <p className="text-[#8FBC8F] text-xs">Easy<br/>Returns</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
