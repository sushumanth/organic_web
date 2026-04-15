// ============================================================================
// Product Detail Page Component
// ============================================================================
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Minus, 
  Plus, 
  ShoppingCart, 
  Heart, 
  Share2, 
  Star, 
  Check, 
  Truck, 
  Shield, 
  RotateCcw,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { toast } from 'sonner';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { useCart } from '../contexts/CartContext';
import ProductCard from '../components/product/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'benefits' | 'ingredients'>('description');

  const product = slug ? getProductBySlug(slug) : undefined;
  const relatedProducts = product ? getRelatedProducts(product.id, 4) : [];

  useEffect(() => {
    window.scrollTo(0, 0);
    setQuantity(1);
    setSelectedImage(0);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0D2818] pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-serif font-bold text-[#F5F5DC] mb-4">Product Not Found</h1>
          <p className="text-[#8FBC8F] mb-6">The product you are looking for does not exist.</p>
          <button
            onClick={() => navigate('/shop')}
            className="bg-[#C9A227] text-[#0D2818] px-6 py-3 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${quantity} x ${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.short_description,
          url: window.location.href,
        });
      } catch (error) {
        // User cancelled share
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const discount = product.original_price 
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  const tabs = [
    { key: 'description', label: 'Description' },
    { key: 'benefits', label: 'Benefits' },
    { key: 'ingredients', label: 'Ingredients' },
  ] as const;

  return (
    <div className="min-h-screen bg-[#0D2818] pt-24 pb-16">
      <div className="px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm mb-8"
          >
            <Link to="/" className="text-[#8FBC8F] hover:text-[#C9A227]">Home</Link>
            <ChevronRight className="w-4 h-4 text-[#8FBC8F]" />
            <Link to="/shop" className="text-[#8FBC8F] hover:text-[#C9A227]">Shop</Link>
            <ChevronRight className="w-4 h-4 text-[#8FBC8F]" />
            {product.category && (
              <>
                <Link to={`/shop/${product.category.slug}`} className="text-[#8FBC8F] hover:text-[#C9A227]">
                  {product.category.name}
                </Link>
                <ChevronRight className="w-4 h-4 text-[#8FBC8F]" />
              </>
            )}
            <span className="text-[#F5F5DC]">{product.name}</span>
          </motion.nav>

          {/* Back Button (Mobile) */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => navigate(-1)}
            className="lg:hidden flex items-center gap-2 text-[#8FBC8F] hover:text-[#C9A227] mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </motion.button>

          {/* Product Details */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative aspect-square bg-[#1a3a25] rounded-2xl overflow-hidden mb-4">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=600&fit=crop';
                  }}
                />
                {discount > 0 && (
                  <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                    -{discount}%
                  </span>
                )}
                {product.is_bestseller && (
                  <span className="absolute top-4 right-4 bg-[#C9A227] text-[#0D2818] text-sm font-bold px-3 py-1 rounded-full">
                    Bestseller
                  </span>
                )}
              </div>
              
              {/* Thumbnail Gallery */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === index ? 'border-[#C9A227]' : 'border-transparent'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} - ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&h=100&fit=crop';
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Category */}
              <p className="text-[#C9A227] text-sm font-medium uppercase tracking-wider mb-2">
                {product.category?.name}
              </p>

              {/* Title */}
              <h1 className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC] mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? 'text-[#C9A227] fill-[#C9A227]' : 'text-[#2d5a2d]'}`} 
                    />
                  ))}
                </div>
                <span className="text-[#8FBC8F]">{product.rating} ({product.review_count} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-[#C9A227]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.original_price && (
                  <span className="text-xl text-[#8FBC8F] line-through">
                    ₹{product.original_price.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              {/* Short Description */}
              <p className="text-[#8FBC8F] mb-6 leading-relaxed">
                {product.short_description}
              </p>

              {/* Weight */}
              {product.weight && (
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-[#8FBC8F]">Weight:</span>
                  <span className="text-[#F5F5DC] font-medium">{product.weight}</span>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[#8FBC8F]">Quantity:</span>
                <div className="flex items-center border border-[#2d5a2d] rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center text-[#8FBC8F] hover:text-[#F5F5DC] hover:bg-[#1a3a25] transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-[#F5F5DC] font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center text-[#8FBC8F] hover:text-[#F5F5DC] hover:bg-[#1a3a25] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#C9A227] text-[#0D2818] px-8 py-4 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {isInCart(product.id) ? 'Add More' : 'Add to Cart'}
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 flex items-center justify-center gap-2 border-2 border-[#C9A227] text-[#C9A227] px-8 py-4 rounded-full font-semibold hover:bg-[#C9A227] hover:text-[#0D2818] transition-colors"
                >
                  Buy Now
                </button>
              </div>

              {/* Secondary Actions */}
              <div className="flex items-center gap-4 mb-8">
                <button
                  onClick={handleWishlist}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                    isWishlisted 
                      ? 'border-red-500 text-red-500' 
                      : 'border-[#2d5a2d] text-[#8FBC8F] hover:border-[#C9A227] hover:text-[#C9A227]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#2d5a2d] text-[#8FBC8F] hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-[#1a3a25] rounded-xl">
                <div className="text-center">
                  <Truck className="w-6 h-6 text-[#C9A227] mx-auto mb-2" />
                  <p className="text-[#8FBC8F] text-xs">Free Shipping<br/>over ₹999</p>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 text-[#C9A227] mx-auto mb-2" />
                  <p className="text-[#8FBC8F] text-xs">100% Natural<br/>Guaranteed</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-6 h-6 text-[#C9A227] mx-auto mb-2" />
                  <p className="text-[#8FBC8F] text-xs">Easy Returns<br/>7 Days</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Product Details Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-16"
          >
            <div className="border-b border-[#2d5a2d] mb-6">
              <div className="flex gap-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`pb-4 text-sm font-medium transition-colors relative ${
                      activeTab === tab.key 
                        ? 'text-[#C9A227]' 
                        : 'text-[#8FBC8F] hover:text-[#F5F5DC]'
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.key && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C9A227]"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#1a3a25] rounded-xl p-6 lg:p-8">
              {activeTab === 'description' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="prose prose-invert max-w-none"
                >
                  <p className="text-[#F5F5DC] leading-relaxed">{product.description}</p>
                </motion.div>
              )}

              {activeTab === 'benefits' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {product.benefits ? (
                    <ul className="space-y-3">
                      {product.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-[#C9A227] mt-0.5 flex-shrink-0" />
                          <span className="text-[#F5F5DC]">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[#8FBC8F]">No benefits information available.</p>
                  )}
                </motion.div>
              )}

              {activeTab === 'ingredients' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {product.ingredients ? (
                    <div className="flex flex-wrap gap-2">
                      {product.ingredients.map((ingredient, index) => (
                        <span 
                          key={index}
                          className="bg-[#0D2818] text-[#F5F5DC] px-4 py-2 rounded-full text-sm"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[#8FBC8F]">No ingredients information available.</p>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-16"
            >
              <h2 className="text-2xl lg:text-3xl font-serif font-bold text-[#F5F5DC] mb-8">
                You May Also Like
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
