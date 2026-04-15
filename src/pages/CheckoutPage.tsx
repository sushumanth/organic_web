// ============================================================================
// Checkout Page Component
// ============================================================================
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  Truck, 
  MapPin, 
  Check, 
  ChevronRight,
  Lock
} from 'lucide-react';
// toast imported but unused in this component
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, total } = useCart();
  const { user } = useAuth();
  
  const [step, setStep] = useState<'shipping' | 'payment'>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [shippingData, setShippingData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const shipping = total > 999 ? 0 : 99;
  const finalTotal = total + shipping;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
    window.scrollTo(0, 0);
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    const orderNumber = `OH${Date.now().toString(36).toUpperCase()}`;
    navigate('/order-success', {
      replace: true,
      state: {
        fromCheckout: true,
        orderNumber,
        placedAt: Date.now(),
      },
    });
  };

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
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
            <h1 className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC]">Checkout</h1>
            
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mt-6">
              <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-[#C9A227]' : 'text-[#8FBC8F]'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step === 'shipping' ? 'bg-[#C9A227] text-[#0D2818]' : 'bg-[#2d5a2d] text-[#8FBC8F]'
                }`}>
                  <Truck className="w-4 h-4" />
                </div>
                <span className="font-medium hidden sm:inline">Shipping</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#2d5a2d]" />
              <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-[#C9A227]' : 'text-[#8FBC8F]'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step === 'payment' ? 'bg-[#C9A227] text-[#0D2818]' : 'bg-[#2d5a2d] text-[#8FBC8F]'
                }`}>
                  <CreditCard className="w-4 h-4" />
                </div>
                <span className="font-medium hidden sm:inline">Payment</span>
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {step === 'shipping' ? (
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-[#1a3a25] rounded-2xl p-6 border border-[#2d5a2d]"
                >
                  <h2 className="text-xl font-semibold text-[#F5F5DC] mb-6 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#C9A227]" />
                    Shipping Information
                  </h2>

                  <form onSubmit={handleShippingSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingData.fullName}
                          onChange={(e) => setShippingData(prev => ({ ...prev, fullName: e.target.value }))}
                          className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227]"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={shippingData.email}
                          onChange={(e) => setShippingData(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227]"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={shippingData.phone}
                        onChange={(e) => setShippingData(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227]"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                        Address *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={shippingData.address}
                        onChange={(e) => setShippingData(prev => ({ ...prev, address: e.target.value }))}
                        className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227] resize-none"
                        placeholder="Enter your full address"
                      />
                    </div>

                    <div className="grid sm:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingData.city}
                          onChange={(e) => setShippingData(prev => ({ ...prev, city: e.target.value }))}
                          className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227]"
                          placeholder="Bangalore"
                        />
                      </div>
                      <div>
                        <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                          State *
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingData.state}
                          onChange={(e) => setShippingData(prev => ({ ...prev, state: e.target.value }))}
                          className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227]"
                          placeholder="Karnataka"
                        />
                      </div>
                      <div>
                        <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                          PIN Code *
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingData.pincode}
                          onChange={(e) => setShippingData(prev => ({ ...prev, pincode: e.target.value }))}
                          className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227]"
                          placeholder="560001"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-[#C9A227] text-[#0D2818] px-8 py-4 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors"
                    >
                      Continue to Payment
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  {/* Payment Method */}
                  <div className="bg-[#1a3a25] rounded-2xl p-6 border border-[#2d5a2d]">
                    <h2 className="text-xl font-semibold text-[#F5F5DC] mb-6 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-[#C9A227]" />
                      Payment Method
                    </h2>

                    <div className="space-y-4">
                      <label className="flex items-center gap-4 p-4 bg-[#0D2818] rounded-xl border border-[#C9A227] cursor-pointer">
                        <div className="w-5 h-5 rounded-full border-2 border-[#C9A227] flex items-center justify-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#C9A227]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[#F5F5DC] font-medium">Cash on Delivery</p>
                          <p className="text-[#8FBC8F] text-sm">Pay when you receive your order</p>
                        </div>
                        <Truck className="w-6 h-6 text-[#C9A227]" />
                      </label>

                      <div className="p-4 bg-[#0D2818]/50 rounded-xl border border-dashed border-[#2d5a2d]">
                        <p className="text-[#8FBC8F] text-sm text-center">
                          <Lock className="w-4 h-4 inline mr-1" />
                          Online payment options coming soon
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Shipping Address Summary */}
                  <div className="bg-[#1a3a25] rounded-2xl p-6 border border-[#2d5a2d]">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-semibold text-[#F5F5DC]">Shipping Address</h2>
                      <button
                        onClick={() => setStep('shipping')}
                        className="text-[#C9A227] text-sm hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                    <div className="text-[#8FBC8F]">
                      <p className="text-[#F5F5DC] font-medium">{shippingData.fullName}</p>
                      <p>{shippingData.address}</p>
                      <p>{shippingData.city}, {shippingData.state} - {shippingData.pincode}</p>
                      <p>Phone: {shippingData.phone}</p>
                    </div>
                  </div>

                  {/* Place Order Button */}
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="w-full flex items-center justify-center gap-2 bg-[#C9A227] text-[#0D2818] px-8 py-4 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#0D2818] border-t-transparent rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Place Order
                        <Check className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </motion.div>
              )}
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="bg-[#1a3a25] rounded-2xl p-6 border border-[#2d5a2d] sticky top-24">
                <h2 className="text-xl font-semibold text-[#F5F5DC] mb-6">Order Summary</h2>

                {/* Items */}
                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-4">
                      <div className="w-16 h-16 bg-[#0D2818] rounded-lg overflow-hidden flex-shrink-0">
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
                      <div className="flex-1 min-w-0">
                        <p className="text-[#F5F5DC] font-medium text-sm truncate">{item.product.name}</p>
                        <p className="text-[#8FBC8F] text-xs">Qty: {item.quantity}</p>
                        <p className="text-[#C9A227] text-sm">
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 pt-6 border-t border-[#2d5a2d]">
                  <div className="flex justify-between text-[#8FBC8F]">
                    <span>Subtotal</span>
                    <span>₹{total.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[#8FBC8F]">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                  </div>
                  <div className="border-t border-[#2d5a2d] pt-3">
                    <div className="flex justify-between text-[#F5F5DC] font-semibold text-lg">
                      <span>Total</span>
                      <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                    </div>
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
