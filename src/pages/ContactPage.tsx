// ============================================================================
// Contact Page Component
// ============================================================================
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle,
  MessageSquare,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Thank you for your message! We will get back to you soon.');

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Organic Farms Road', 'Bangalore, Karnataka 560001', 'India'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+91 98765 43210', '+91 80 1234 5678'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['hello@organicharvest.com', 'support@organicharvest.com'],
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Monday - Saturday: 9AM - 6PM', 'Sunday: Closed'],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D2818] pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#2d5a2d]/30 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-[#C9A227] text-sm font-semibold tracking-wider uppercase">Get in Touch</span>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-[#F5F5DC] mt-4 mb-6">
              We&apos;d Love to Hear From You
            </h1>
            <p className="text-[#8FBC8F] text-lg max-w-2xl mx-auto">
              Have questions about our products or want to partner with us? 
              Reach out and we&apos;ll get back to you as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#1a3a25] rounded-2xl p-6 border border-[#2d5a2d] hover:border-[#C9A227] transition-colors"
                >
                  <div className="w-12 h-12 bg-[#C9A227]/20 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-[#C9A227]" />
                  </div>
                  <h3 className="text-[#F5F5DC] font-semibold text-lg mb-3">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-[#8FBC8F] text-sm">{detail}</p>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-[#1a3a25] rounded-2xl p-8 border border-[#2d5a2d]">
                <h2 className="text-2xl font-serif font-bold text-[#F5F5DC] mb-2">Send us a Message</h2>
                <p className="text-[#8FBC8F] mb-8">Fill out the form below and we&apos;ll get back to you shortly.</p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-[#F5F5DC] text-xl font-semibold mb-2">Message Sent!</h3>
                    <p className="text-[#8FBC8F]">Thank you for reaching out. We&apos;ll respond soon.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-[#F5F5DC] text-sm font-medium mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227] transition-colors"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-[#F5F5DC] text-sm font-medium mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227] transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-[#F5F5DC] text-sm font-medium mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227] transition-colors"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-[#F5F5DC] text-sm font-medium mb-2">
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227] transition-colors resize-none"
                        placeholder="Tell us how we can help you..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-[#C9A227] text-[#0D2818] px-8 py-4 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-[#0D2818] border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-[#1a3a25] rounded-2xl p-2 border border-[#2d5a2d] h-full min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.566599037!2d77.46613094214842!3d12.954280230267847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1704067200000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: '12px', minHeight: '400px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Organic Harvest Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#25D366] rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
                <MessageSquare className="w-7 h-7 text-[#25D366]" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl">Chat with us on WhatsApp</h3>
                <p className="text-white/80">Get instant replies to your queries</p>
              </div>
            </div>
            <a
              href="https://wa.me/919876543210?text=Hello! I have a question about your products."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#25D366] px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Chat
            </a>
          </motion.div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-serif font-bold text-[#F5F5DC] mb-6">Follow Us</h2>
            <p className="text-[#8FBC8F] mb-8 max-w-md mx-auto">
              Stay updated with our latest products, offers, and behind-the-scenes content.
            </p>
            <div className="flex items-center justify-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-[#1a3a25] border border-[#2d5a2d] rounded-full flex items-center justify-center text-[#8FBC8F] hover:bg-[#C9A227] hover:text-[#0D2818] hover:border-[#C9A227] transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-[#1a3a25] border border-[#2d5a2d] rounded-full flex items-center justify-center text-[#8FBC8F] hover:bg-[#C9A227] hover:text-[#0D2818] hover:border-[#C9A227] transition-colors"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-[#1a3a25] border border-[#2d5a2d] rounded-full flex items-center justify-center text-[#8FBC8F] hover:bg-[#C9A227] hover:text-[#0D2818] hover:border-[#C9A227] transition-colors"
              >
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
