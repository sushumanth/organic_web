// ============================================================================
// Navigation Bar Component
// ============================================================================
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  Search, 
  LogOut,
  ChevronDown,
  Leaf
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { categories } from '../../data/products';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { user, signOut } = useAuth();
  const { itemCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0D2818]/95 backdrop-blur-md shadow-lg' 
            : 'bg-transparent'
        }`}
      >
        {/* Top Bar */}
        <div className="bg-[#C9A227] text-[#0D2818] py-1.5 px-4 text-center text-xs sm:text-sm font-medium">
          <span className="hidden sm:inline">Free shipping on orders above ₹999 | </span>
          Use code <span className="font-bold">ORGANIC20</span> for 20% off
        </div>

        {/* Main Navbar */}
        <nav className="px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between h-16 lg:h-20">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-full bg-[#C9A227] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Leaf className="w-5 h-5 text-[#0D2818]" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-[#F5F5DC] font-serif text-xl lg:text-2xl font-bold leading-tight">
                    Organic
                  </h1>
                  <p className="text-[#8FBC8F] text-xs tracking-wider">HARVEST</p>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center gap-8">
                {navLinks.map((link) => (
                  <div key={link.href} className="relative">
                    {link.label === 'Shop' ? (
                      <div 
                        className="relative"
                        onMouseEnter={() => setIsCategoryOpen(true)}
                        onMouseLeave={() => setIsCategoryOpen(false)}
                      >
                        <button className="flex items-center gap-1 text-[#F5F5DC] hover:text-[#C9A227] transition-colors font-medium">
                          {link.label}
                          <ChevronDown className={`w-4 h-4 transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
                        </button>
                        
                        <AnimatePresence>
                          {isCategoryOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              transition={{ duration: 0.2 }}
                              className="absolute top-full left-0 mt-2 w-56 bg-[#1a3a25] rounded-lg shadow-xl border border-[#2d5a2d] overflow-hidden"
                            >
                              {categories.map((category) => (
                                <Link
                                  key={category.id}
                                  to={`/shop/${category.slug}`}
                                  className="block px-4 py-3 text-[#F5F5DC] hover:bg-[#C9A227] hover:text-[#0D2818] transition-colors"
                                >
                                  {category.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        to={link.href}
                        className={`text-[#F5F5DC] hover:text-[#C9A227] transition-colors font-medium ${
                          location.pathname === link.href ? 'text-[#C9A227]' : ''
                        }`}
                      >
                        {link.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              {/* Search Bar - Desktop */}
              <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
                <div className="relative w-full">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#1a3a25] border border-[#2d5a2d] rounded-full py-2 pl-4 pr-10 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227] transition-colors"
                  />
                  <button 
                    type="submit"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8FBC8F] hover:text-[#C9A227] transition-colors"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Right Actions */}
              <div className="flex items-center gap-2 sm:gap-4">
                {/* Cart */}
                <Link 
                  to="/cart" 
                  className="relative p-2 text-[#F5F5DC] hover:text-[#C9A227] transition-colors"
                >
                  <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
                  {itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#C9A227] text-[#0D2818] text-xs font-bold rounded-full flex items-center justify-center">
                      {itemCount}
                    </span>
                  )}
                </Link>

                {/* User */}
                {user ? (
                  <div className="relative group">
                    <button className="flex items-center gap-2 p-2 text-[#F5F5DC] hover:text-[#C9A227] transition-colors">
                      <User className="w-5 h-5 sm:w-6 sm:h-6" />
                      <span className="hidden sm:inline text-sm">{user.name?.split(' ')[0]}</span>
                    </button>
                    
                    <div className="absolute right-0 top-full mt-2 w-48 bg-[#1a3a25] rounded-lg shadow-xl border border-[#2d5a2d] overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                      <div className="px-4 py-3 border-b border-[#2d5a2d]">
                        <p className="text-[#F5F5DC] font-medium">{user.name}</p>
                        <p className="text-[#8FBC8F] text-sm">{user.email}</p>
                      </div>
                      {user.role === 'admin' && (
                        <Link
                          to="/admin"
                          className="block px-4 py-3 text-[#F5F5DC] hover:bg-[#C9A227] hover:text-[#0D2818] transition-colors"
                        >
                          Admin Dashboard
                        </Link>
                      )}
                      <button
                        onClick={() => signOut()}
                        className="w-full text-left px-4 py-3 text-[#F5F5DC] hover:bg-[#C9A227] hover:text-[#0D2818] transition-colors flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                ) : (
                  <Link 
                    to="/login"
                    className="p-2 text-[#F5F5DC] hover:text-[#C9A227] transition-colors"
                  >
                    <User className="w-5 h-5 sm:w-6 sm:h-6" />
                  </Link>
                )}

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden p-2 text-[#F5F5DC] hover:text-[#C9A227] transition-colors"
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div 
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3 }}
              className="absolute right-0 top-0 h-full w-80 max-w-full bg-[#0D2818] border-l border-[#2d5a2d] overflow-y-auto"
            >
              <div className="p-6 pt-24">
                {/* Mobile Search */}
                <form onSubmit={handleSearch} className="mb-6">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-[#1a3a25] border border-[#2d5a2d] rounded-full py-3 pl-4 pr-10 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227]"
                    />
                    <button 
                      type="submit"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8FBC8F]"
                    >
                      <Search className="w-5 h-5" />
                    </button>
                  </div>
                </form>

                {/* Mobile Nav Links */}
                <div className="space-y-4">
                  {navLinks.map((link) => (
                    <div key={link.href}>
                      {link.label === 'Shop' ? (
                        <div>
                          <button 
                            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                            className="flex items-center justify-between w-full text-[#F5F5DC] text-lg font-medium py-2"
                          >
                            {link.label}
                            <ChevronDown className={`w-5 h-5 transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
                          </button>
                          <AnimatePresence>
                            {isCategoryOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-4 space-y-2 mt-2">
                                  <Link
                                    to="/shop"
                                    className="block text-[#8FBC8F] hover:text-[#C9A227] py-1"
                                  >
                                    All Products
                                  </Link>
                                  {categories.map((category) => (
                                    <Link
                                      key={category.id}
                                      to={`/shop/${category.slug}`}
                                      className="block text-[#8FBC8F] hover:text-[#C9A227] py-1"
                                    >
                                      {category.name}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          to={link.href}
                          className={`block text-lg font-medium py-2 ${
                            location.pathname === link.href 
                              ? 'text-[#C9A227]' 
                              : 'text-[#F5F5DC]'
                          }`}
                        >
                          {link.label}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>

                {/* Mobile User Actions */}
                {user && (
                  <div className="mt-8 pt-6 border-t border-[#2d5a2d]">
                    <p className="text-[#F5F5DC] font-medium mb-2">{user.name}</p>
                    <p className="text-[#8FBC8F] text-sm mb-4">{user.email}</p>
                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="block text-[#F5F5DC] hover:text-[#C9A227] py-2"
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => signOut()}
                      className="flex items-center gap-2 text-[#F5F5DC] hover:text-[#C9A227] py-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
