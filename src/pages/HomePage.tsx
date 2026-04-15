// ============================================================================
// Home Page Component
// ============================================================================
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Leaf, 
  Droplets, 
  FlaskConical, 
  Truck, 
  Star,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useRef } from 'react';
import { categories, getBestsellers, getFeaturedProducts, testimonials } from '../data/products';
import ProductCard from '../components/product/ProductCard';

export default function HomePage() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const features = [
    {
      icon: Leaf,
      title: '100% Natural',
      description: 'All our products are sourced directly from organic farms without any chemical processing.'
    },
    {
      icon: Droplets,
      title: 'Chemical Free',
      description: 'No pesticides, preservatives, or artificial additives in any of our products.'
    },
    {
      icon: FlaskConical,
      title: 'Lab Tested',
      description: 'Every batch is rigorously tested to ensure purity and quality standards.'
    },
    {
      icon: Truck,
      title: 'Farm to Home',
      description: 'Direct sourcing ensures freshness and fair prices for farmers and consumers.'
    }
  ];

  const bestsellers = getBestsellers();
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="bg-[#0D2818]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background Pattern */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#2d5a2d]/30 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 lg:py-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 bg-[#C9A227]/20 border border-[#C9A227]/40 rounded-full px-4 py-2 mb-6"
                >
                  <Leaf className="w-4 h-4 text-[#C9A227]" />
                  <span className="text-[#C9A227] text-sm font-medium">100% Organic & Natural</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-[#F5F5DC] leading-tight mb-6"
                >
                  From Farm to{' '}
                  <span className="text-[#C9A227]">Your Home</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-[#8FBC8F] text-lg lg:text-xl max-w-xl mx-auto lg:mx-0 mb-8"
                >
                  Discover the pure taste of nature with our handpicked organic products. 
                  Sourced directly from local farmers, delivered fresh to your doorstep.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                >
                  <Link
                    to="/shop"
                    className="inline-flex items-center justify-center gap-2 bg-[#C9A227] text-[#0D2818] px-8 py-4 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors"
                  >
                    Shop Now
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/about"
                    className="inline-flex items-center justify-center gap-2 border-2 border-[#F5F5DC] text-[#F5F5DC] px-8 py-4 rounded-full font-semibold hover:bg-[#F5F5DC] hover:text-[#0D2818] transition-colors"
                  >
                    Our Story
                  </Link>
                </motion.div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-[#2d5a2d]"
                >
                  {[
                    { value: '50+', label: 'Organic Products' },
                    { value: '10K+', label: 'Happy Customers' },
                    { value: '100%', label: 'Natural' },
                  ].map((stat, index) => (
                    <div key={index} className="text-center lg:text-left">
                      <p className="text-2xl lg:text-3xl font-bold text-[#C9A227]">{stat.value}</p>
                      <p className="text-[#8FBC8F] text-sm">{stat.label}</p>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right Content - Hero Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative"
              >
                <div className="relative aspect-square max-w-lg mx-auto">
                  {/* Decorative Rings */}
                  <div className="absolute inset-0 rounded-full border-2 border-[#C9A227]/20 animate-pulse" />
                  <div className="absolute inset-4 rounded-full border-2 border-[#C9A227]/10" />
                  
                  {/* Main Image */}
                  <div className="absolute inset-8 rounded-full overflow-hidden bg-gradient-to-br from-[#1a3a25] to-[#0D2818] flex items-center justify-center">
                    <img
                      src="/images/hero-products.jpg"
                      alt="Organic Products"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=800&fit=crop';
                      }}
                    />
                  </div>

                  {/* Floating Badges */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute top-4 right-4 bg-[#C9A227] text-[#0D2818] px-4 py-2 rounded-full font-bold text-sm shadow-lg"
                  >
                    20% OFF
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute bottom-8 left-0 bg-white text-[#0D2818] px-4 py-3 rounded-xl shadow-lg flex items-center gap-3"
                  >
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-[#C9A227] border-2 border-white flex items-center justify-center text-xs font-bold">
                          {String.fromCharCode(64 + i)}
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="font-bold text-sm">10,000+</p>
                      <p className="text-xs text-gray-500">Happy Customers</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#C9A227] text-sm font-semibold tracking-wider uppercase">Browse Collection</span>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC] mt-2">
              Shop by Category
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/shop/${category.slug}`}
                  className="group block relative overflow-hidden rounded-2xl aspect-square"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2818] via-[#0D2818]/50 to-transparent z-10" />
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://images.unsplash.com/photo-${[
                        '1542838132-92c53300491e',
                        '1474979266403-7eaacbcd87c5',
                        '1587049352846-4a222e784d38',
                        '1501430658117-bf42a4b8d70a',
                        '1596040033229-a9824ebd057d'
                      ][index]}?w=400&h=400&fit=crop`;
                    }}
                  />
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-end p-4">
                    <h3 className="text-[#F5F5DC] font-semibold text-lg group-hover:text-[#C9A227] transition-colors">
                      {category.name}
                    </h3>
                    <span className="text-[#8FBC8F] text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      Shop Now
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12 bg-[#05140A]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#C9A227] text-sm font-semibold tracking-wider uppercase">Most Popular</span>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC] mt-2">
                Bestsellers
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex gap-2"
            >
              <button
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-full border border-[#2d5a2d] flex items-center justify-center text-[#8FBC8F] hover:bg-[#C9A227] hover:text-[#0D2818] hover:border-[#C9A227] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-full border border-[#2d5a2d] flex items-center justify-center text-[#8FBC8F] hover:bg-[#C9A227] hover:text-[#0D2818] hover:border-[#C9A227] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          </div>

          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {bestsellers.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex-shrink-0 w-72"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#C9A227] text-sm font-semibold tracking-wider uppercase">Our Promise</span>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC] mt-2 mb-4">
              Why Choose Organic Harvest?
            </h2>
            <p className="text-[#8FBC8F] max-w-2xl mx-auto">
              We are committed to bringing you the purest organic products while supporting sustainable farming practices.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-[#1a3a25] border border-[#2d5a2d] flex items-center justify-center group-hover:bg-[#C9A227] group-hover:border-[#C9A227] transition-colors">
                    <Icon className="w-10 h-10 text-[#C9A227] group-hover:text-[#0D2818] transition-colors" />
                  </div>
                  <h3 className="text-[#F5F5DC] font-semibold text-xl mb-3">{feature.title}</h3>
                  <p className="text-[#8FBC8F] text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12 bg-[#05140A]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#C9A227] text-sm font-semibold tracking-wider uppercase">Curated Selection</span>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC] mt-2">
              Featured Products
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 border-2 border-[#C9A227] text-[#C9A227] px-8 py-3 rounded-full font-semibold hover:bg-[#C9A227] hover:text-[#0D2818] transition-colors"
            >
              View All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#C9A227] text-sm font-semibold tracking-wider uppercase">Testimonials</span>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC] mt-2">
              What Our Customers Say
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#1a3a25] border border-[#2d5a2d] rounded-2xl p-6"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < testimonial.rating ? 'text-[#C9A227] fill-[#C9A227]' : 'text-[#2d5a2d]'}`} 
                    />
                  ))}
                </div>
                <p className="text-[#F5F5DC] mb-6 leading-relaxed">&ldquo;{testimonial.comment}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#C9A227] flex items-center justify-center text-[#0D2818] font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[#F5F5DC] font-semibold">{testimonial.name}</p>
                    <p className="text-[#8FBC8F] text-sm">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#C9A227] to-[#d4b43a] p-8 lg:p-16"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10 text-center">
              <h2 className="text-3xl lg:text-5xl font-serif font-bold text-[#0D2818] mb-4">
                Start Your Organic Journey Today
              </h2>
              <p className="text-[#0D2818]/80 max-w-2xl mx-auto mb-8 text-lg">
                Join thousands of health-conscious families who have made the switch to organic living. 
                Get 20% off your first order!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center gap-2 bg-[#0D2818] text-[#F5F5DC] px-8 py-4 rounded-full font-semibold hover:bg-[#1a3a25] transition-colors"
                >
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#0D2818] text-[#0D2818] px-8 py-4 rounded-full font-semibold hover:bg-[#0D2818] hover:text-[#F5F5DC] transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
