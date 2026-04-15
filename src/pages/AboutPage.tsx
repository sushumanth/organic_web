// ============================================================================
// About Us Page Component
// ============================================================================
import { motion } from 'framer-motion';
import { Leaf, Heart, Users, Sprout, Award, Globe } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Leaf,
      title: '100% Organic',
      description: 'All our products are certified organic, grown without synthetic pesticides or fertilizers.'
    },
    {
      icon: Heart,
      title: 'Farmer First',
      description: 'We work directly with farmers, ensuring fair prices and sustainable livelihoods.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'We believe in building strong communities through transparent and ethical business practices.'
    },
    {
      icon: Sprout,
      title: 'Sustainable Farming',
      description: 'Our farming partners use traditional methods that preserve soil health and biodiversity.'
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'Every product undergoes rigorous testing to ensure purity and nutritional value.'
    },
    {
      icon: Globe,
      title: 'Eco-Friendly',
      description: 'We use sustainable packaging and minimize our carbon footprint at every step.'
    }
  ];

  const milestones = [
    { year: '2018', title: 'The Beginning', description: 'Organic Harvest was founded with a mission to connect farmers directly with consumers.' },
    { year: '2019', title: 'First 100 Farmers', description: 'Partnered with our first 100 organic farmers across Karnataka and Kerala.' },
    { year: '2020', title: 'Certification', description: 'Received organic certification from USDA and India Organic.' },
    { year: '2021', title: '10,000 Customers', description: 'Reached the milestone of 10,000 happy customers.' },
    { year: '2022', title: 'Pan India Presence', description: 'Expanded our operations to serve customers across all states of India.' },
    { year: '2023', title: 'Export Beginnings', description: 'Started exporting our premium products to international markets.' },
  ];

  return (
    <div className="min-h-screen bg-[#0D2818] pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 xl:px-12 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#2d5a2d]/30 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#C9A227] text-sm font-semibold tracking-wider uppercase">Our Story</span>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-[#F5F5DC] mt-4 mb-6">
                Nurturing Health, <span className="text-[#C9A227]">Naturally</span>
              </h1>
              <p className="text-[#8FBC8F] text-lg leading-relaxed mb-6">
                Organic Harvest began with a simple belief: that everyone deserves access to pure, 
                natural food grown with care for the earth and its people.
              </p>
              <p className="text-[#8FBC8F] leading-relaxed mb-6">
                What started as a small initiative to help local farmers sell their organic produce 
                has grown into a movement that connects thousands of farmers with health-conscious 
                consumers across India and beyond.
              </p>
              <p className="text-[#8FBC8F] leading-relaxed">
                Today, we work with over 500 certified organic farmers, bringing you the finest 
                honey, ghee, pickles, millets, and spices - all grown using traditional methods 
                that have been passed down through generations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="/images/about-hero.jpg"
                  alt="Organic farming"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&h=600&fit=crop';
                  }}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#C9A227] text-[#0D2818] p-6 rounded-xl">
                <p className="text-4xl font-bold">500+</p>
                <p className="text-sm">Partner Farmers</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12 bg-[#05140A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#1a3a25] rounded-2xl p-8 lg:p-10 border border-[#2d5a2d]"
            >
              <div className="w-14 h-14 bg-[#C9A227]/20 rounded-xl flex items-center justify-center mb-6">
                <Sprout className="w-7 h-7 text-[#C9A227]" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-[#F5F5DC] mb-4">Our Mission</h2>
              <p className="text-[#8FBC8F] leading-relaxed">
                To make organic food accessible to every household while ensuring fair livelihoods 
                for farmers. We strive to preserve traditional farming practices and promote 
                sustainable agriculture for future generations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#1a3a25] rounded-2xl p-8 lg:p-10 border border-[#2d5a2d]"
            >
              <div className="w-14 h-14 bg-[#C9A227]/20 rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-[#C9A227]" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-[#F5F5DC] mb-4">Our Vision</h2>
              <p className="text-[#8FBC8F] leading-relaxed">
                A world where organic farming is the norm, not the exception. Where every meal 
                nourishes both the body and the planet. Where farmers are respected as the 
                guardians of our food and land.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#C9A227] text-sm font-semibold tracking-wider uppercase">What We Stand For</span>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC] mt-2">
              Our Core Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="w-14 h-14 bg-[#1a3a25] border border-[#2d5a2d] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#C9A227] group-hover:border-[#C9A227] transition-colors">
                    <Icon className="w-7 h-7 text-[#C9A227] group-hover:text-[#0D2818] transition-colors" />
                  </div>
                  <h3 className="text-[#F5F5DC] font-semibold text-xl mb-2">{value.title}</h3>
                  <p className="text-[#8FBC8F] leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12 bg-[#05140A]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#C9A227] text-sm font-semibold tracking-wider uppercase">Our Journey</span>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC] mt-2">
              Milestones
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-[#2d5a2d] lg:-translate-x-1/2" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-start gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 lg:left-1/2 w-4 h-4 bg-[#C9A227] rounded-full border-4 border-[#0D2818] lg:-translate-x-1/2 z-10" />

                  {/* Content */}
                  <div className={`ml-12 lg:ml-0 lg:w-5/12 ${
                    index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'
                  }`}>
                    <span className="inline-block bg-[#C9A227] text-[#0D2818] text-sm font-bold px-3 py-1 rounded-full mb-2">
                      {milestone.year}
                    </span>
                    <h3 className="text-[#F5F5DC] font-semibold text-xl mb-2">{milestone.title}</h3>
                    <p className="text-[#8FBC8F]">{milestone.description}</p>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden lg:block lg:w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '500+', label: 'Partner Farmers' },
              { value: '50+', label: 'Organic Products' },
              { value: '50K+', label: 'Happy Customers' },
              { value: '15+', label: 'States Covered' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl lg:text-5xl font-bold text-[#C9A227] mb-2">{stat.value}</p>
                <p className="text-[#8FBC8F]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#C9A227] to-[#d4b43a] p-8 lg:p-16 text-center"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#0D2818] mb-4">
                Join the Organic Revolution
              </h2>
              <p className="text-[#0D2818]/80 max-w-2xl mx-auto mb-8">
                Be part of our mission to make organic food accessible to everyone. 
                Start your journey towards a healthier lifestyle today.
              </p>
              <a
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#0D2818] text-[#F5F5DC] px-8 py-4 rounded-full font-semibold hover:bg-[#1a3a25] transition-colors"
              >
                Explore Our Products
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
