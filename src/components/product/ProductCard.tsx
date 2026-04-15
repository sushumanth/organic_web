// ============================================================================
// Product Card Component
// ============================================================================
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';
import { toast } from 'sonner';
import type { Product } from '../../types';
import { useCart } from '../../contexts/CartContext';

interface ProductCardProps {
  product: Product;
  showQuickAdd?: boolean;
}

export default function ProductCard({ product, showQuickAdd = true }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  const discount = product.original_price 
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group"
    >
      <Link to={`/product/${product.slug}`}>
        <div className="bg-[#1a3a25] rounded-2xl overflow-hidden border border-[#2d5a2d] hover:border-[#C9A227] transition-colors">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-[#0D2818]">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop';
              }}
            />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.is_bestseller && (
                <span className="bg-[#C9A227] text-[#0D2818] text-xs font-bold px-3 py-1 rounded-full">
                  Bestseller
                </span>
              )}
              {discount > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  -{discount}%
                </span>
              )}
            </div>

            {/* Quick Actions */}
            {showQuickAdd && (
              <div className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-3 transition-opacity ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                <button
                  onClick={handleAddToCart}
                  className="w-12 h-12 bg-[#C9A227] rounded-full flex items-center justify-center text-[#0D2818] hover:bg-[#d4b43a] hover:scale-110 transition-all"
                  title="Add to Cart"
                >
                  <ShoppingCart className="w-5 h-5" />
                </button>
                <button
                  onClick={handleWishlist}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
                    isWishlisted 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white text-[#0D2818] hover:bg-red-50'
                  }`}
                  title="Add to Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
                <Link
                  to={`/product/${product.slug}`}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0D2818] hover:bg-[#F5F5DC] hover:scale-110 transition-all"
                  title="Quick View"
                >
                  <Eye className="w-5 h-5" />
                </Link>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Category */}
            <p className="text-[#8FBC8F] text-xs uppercase tracking-wider mb-1">
              {product.category?.name || 'Organic'}
            </p>

            {/* Title */}
            <h3 className="text-[#F5F5DC] font-semibold text-lg mb-2 line-clamp-1 group-hover:text-[#C9A227] transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3.5 h-3.5 ${i < Math.floor(product.rating || 0) ? 'text-[#C9A227] fill-[#C9A227]' : 'text-[#2d5a2d]'}`} 
                  />
                ))}
              </div>
              <span className="text-[#8FBC8F] text-xs">({product.review_count || 0})</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-[#C9A227] font-bold text-xl">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.original_price && (
                <span className="text-[#8FBC8F] line-through text-sm">
                  ₹{product.original_price.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {/* Weight */}
            {product.weight && (
              <p className="text-[#8FBC8F] text-xs mt-2">{product.weight}</p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
