// ============================================================================
// Footer Component
// ============================================================================
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Leaf, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter,
  Send,
  Heart
} from 'lucide-react';
import { toast } from 'sonner';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success('Thank you for subscribing! You will receive our latest updates.');
      setEmail('');
    }
  };

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Shop All', href: '/shop' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ];

  const categories = [
    { label: 'Honey', href: '/shop/honey' },
    { label: 'Ghee', href: '/shop/ghee' },
    { label: 'Pickles', href: '/shop/pickles' },
    { label: 'Millets', href: '/shop/millets' },
    { label: 'Spices', href: '/shop/spices' },
  ];

  return (
    <footer className="bg-[#05140A] border-t border-[#2d5a2d]/30">
      {/* Main Footer */}
      <div className="px-4 sm:px-6 lg:px-8 xl:px-12 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1"
            >
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#C9A227] flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-[#0D2818]" />
                </div>
                <div>
                  <h2 className="text-[#F5F5DC] font-serif text-2xl font-bold">Organic</h2>
                  <p className="text-[#8FBC8F] text-xs tracking-widest">HARVEST</p>
                </div>
              </Link>
              <p className="text-[#8FBC8F] text-sm leading-relaxed mb-6">
                Bringing nature&apos;s finest from farm to your home. Pure, organic, and sustainably sourced products for a healthier lifestyle.
              </p>
              <div className="flex items-center gap-4">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#1a3a25] flex items-center justify-center text-[#8FBC8F] hover:bg-[#C9A227] hover:text-[#0D2818] transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#1a3a25] flex items-center justify-center text-[#8FBC8F] hover:bg-[#C9A227] hover:text-[#0D2818] transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#1a3a25] flex items-center justify-center text-[#8FBC8F] hover:bg-[#C9A227] hover:text-[#0D2818] transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-[#F5F5DC] font-semibold text-lg mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link 
                      to={link.href}
                      className="text-[#8FBC8F] hover:text-[#C9A227] transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-[#F5F5DC] font-semibold text-lg mb-6">Categories</h3>
              <ul className="space-y-3">
                {categories.map((link) => (
                  <li key={link.label}>
                    <Link 
                      to={link.href}
                      className="text-[#8FBC8F] hover:text-[#C9A227] transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact & Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-[#F5F5DC] font-semibold text-lg mb-6">Contact Us</h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C9A227] mt-0.5 flex-shrink-0" />
                  <p className="text-[#8FBC8F] text-sm">
                    123 Organic Farms Road,<br />
                    Bangalore, Karnataka 560001
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
                  <a href="tel:+919876543210" className="text-[#8FBC8F] text-sm hover:text-[#C9A227]">
                    +91 98765 43210
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
                  <a href="mailto:hello@organicharvest.com" className="text-[#8FBC8F] text-sm hover:text-[#C9A227]">
                    hello@organicharvest.com
                  </a>
                </div>
              </div>

              {/* Newsletter */}
              <div>
                <h4 className="text-[#F5F5DC] font-medium mb-3">Subscribe to Newsletter</h4>
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-[#1a3a25] border border-[#2d5a2d] rounded-lg px-4 py-2 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227] text-sm"
                  />
                  <button
                    type="submit"
                    className="bg-[#C9A227] text-[#0D2818] px-4 py-2 rounded-lg hover:bg-[#d4b43a] transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#2d5a2d]/30 px-4 sm:px-6 lg:px-8 xl:px-12 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#8FBC8F] text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} Organic Harvest. All rights reserved.
          </p>
          <p className="text-[#8FBC8F] text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for a healthier India
          </p>
        </div>
      </div>

      {/* WhatsApp Chat Button */}
      <a
        href="https://wa.me/919876543210?text=Hello! I'm interested in your organic products."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </footer>
  );
}
