import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  MessageCircle, 
  Menu, 
  X, 
  Star, 
  CheckCircle2,
  IceCream,
  Leaf,
  Popcorn,
  Apple,
  GlassWater,
  Gamepad2,
  PartyPopper,
  Palmtree,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { cn } from './lib/utils';
import { SERVICES, PORTFOLIO, TESTIMONIALS, TRUST_POINTS } from './constants';

const iconMap: Record<string, any> = {
  IceCream,
  Leaf,
  Popcorn,
  Apple,
  GlassWater,
  Gamepad2,
  PartyPopper,
  Palmtree
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-white/30">
            <img
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%236A8F76'/%3E%3Cstop offset='100%25' stop-color='%233AA39C'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23g)'/%3E%3Ctext x='50' y='55' dominant-baseline='middle' text-anchor='middle' font-family='Inter, sans-serif' font-weight='800' font-size='44' fill='%23FFFFFF'%3ESK%3C/text%3E%3C/svg%3E"
              alt="SK logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className={cn(
            "font-display font-bold text-2xl tracking-tight",
            isScrolled ? "text-maroon" : "text-white"
          )}></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-gold",
                isScrolled ? "text-gray-700" : "text-white/90"
              )}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact"
            className="bg-maroon text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-maroon/90 transition-all shadow-lg hover:shadow-maroon/20"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? "text-maroon" : "text-white"} /> : <Menu className={isScrolled ? "text-maroon" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-gray-800 border-b border-gray-100 pb-2"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-maroon text-white text-center py-3 rounded-xl font-bold"
            >
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1920&auto=format&fit=crop" 
          alt="Wedding Stage"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4 block">Event Management Excellence</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-tight">
            We Create <span className="italic text-gold italic-small">YOU</span> Celebrate..!
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light">
            Crafting premium, emotional, and unforgettable moments with a touch of elegance and tradition.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#contact"
              className="w-full sm:w-auto bg-gold text-maroon px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-maroon transition-all shadow-2xl flex items-center justify-center gap-2"
            >
              Book Now <ArrowRight size={20} />
            </a>
            <a 
              href="#work"
              className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2"
            >
              View Our Work
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Contact */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="https://wa.me/919360306362"
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl"
        >
          <MessageCircle size={30} />
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="tel:9360306362"
          className="w-14 h-14 bg-maroon text-white rounded-full flex items-center justify-center shadow-2xl"
        >
          <Phone size={24} />
        </motion.a>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-gold rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-soft-green/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-maroon font-semibold tracking-widest uppercase text-xs"
          >
            What We Offer
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2"
          >
            Our Delightful Services
          </motion.h2>
          <div className="w-20 h-1 bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl text-maroon shadow-lg">
                    <Icon size={24} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Wedding', 'Birthday', 'Decoration', 'Food'];
  
  const filteredItems = filter === 'All' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(item => item.category === filter);

  return (
    <section id="work" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-maroon font-semibold tracking-widest uppercase text-xs">Our Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2">Showcasing Our Work</h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all",
                  filter === cat 
                    ? "bg-maroon text-white shadow-lg" 
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-[4/5] rounded-3xl overflow-hidden group cursor-pointer"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-gold text-xs font-bold uppercase tracking-widest mb-2">{item.category}</span>
                  <h3 className="text-white text-2xl font-display font-bold">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-24 bg-maroon text-white overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-gold font-semibold tracking-widest uppercase text-xs">Why Skanda Events</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-8 leading-tight">
              Crafting Your Dreams Into <span className="text-gold italic">Reality</span>
            </h2>
            <p className="text-white/70 text-lg mb-10 leading-relaxed">
              With years of experience in creating magical moments, we bring a unique blend of traditional South Indian culture and modern elegance to every event.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TRUST_POINTS.map((point, index) => (
                <motion.div 
                  key={point}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                    <CheckCircle2 size={18} />
                  </div>
                  <span className="font-medium text-lg">{point}</span>
                </motion.div>
              ))}
            </div>

          
          </div>

          <div className="relative">
            <div className="aspect-square rounded-full border-2 border-gold/30 p-4 animate-spin-slow">
              <div className="w-full h-full rounded-full border-2 border-gold/10" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[85%] h-[85%] rounded-3xl overflow-hidden shadow-2xl rotate-3">
                <img 
                  src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop" 
                  alt="Event Setup"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-soft-green/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-maroon font-semibold tracking-widest uppercase text-xs">Happy Clients</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2">What They Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={cn(i < t.rating ? "text-gold fill-gold" : "text-gray-200")} 
                  />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6 flex-grow">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-maroon/10 rounded-full flex items-center justify-center text-maroon font-bold">
                  {t.name[0]}
                </div>
                <span className="font-bold text-gray-900">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: '',
    date: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to a backend or email service
    console.log('Form submitted:', formData);
    alert('Thank you! We will get back to you soon.');
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Contact Info */}
            <div className="bg-maroon p-12 lg:p-16 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">Let's Create Your Moment</h2>
                <p className="text-white/70 mb-12 text-lg">
                  Ready to start planning? Fill out the form or reach out to us directly. We're excited to hear from you!
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-gold shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-white/50 text-sm uppercase tracking-widest font-bold mb-1">Call Us</p>
                      <a href="tel:9360306362" className="text-xl font-medium hover:text-gold transition-colors">9360306362</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-gold shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-white/50 text-sm uppercase tracking-widest font-bold mb-1">Email Us</p>
                      <a href="mailto:skandaeventsgobi@gmail.com" className="text-xl font-medium hover:text-gold transition-colors">skandaeventsgobi@gmail.com</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-gold shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-white/50 text-sm uppercase tracking-widest font-bold mb-1">Location</p>
                      <p className="text-xl font-medium leading-relaxed">Gobichettipalayam - 638476</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-16">
                <p className="text-white/50 text-sm uppercase tracking-widest font-bold mb-4">Follow Us</p>
                <div className="flex gap-4">
                  <a href="https://instagram.com/skanda_._events" className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-gold hover:text-maroon transition-all">
                    <Instagram size={24} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-12 lg:p-16">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Your Name"
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-maroon focus:ring-0 transition-all outline-none"
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Phone</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="Phone Number"
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-maroon focus:ring-0 transition-all outline-none"
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Event Type</label>
                    <select 
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-maroon focus:ring-0 transition-all outline-none appearance-none"
                      onChange={(e) => setFormData({...formData, eventType: e.target.value})}
                    >
                      <option>Wedding</option>
                      <option>Birthday</option>
                      <option>Corporate</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Event Date</label>
                    <input 
                      type="date" 
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-maroon focus:ring-0 transition-all outline-none"
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your event..."
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-maroon focus:ring-0 transition-all outline-none resize-none"
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-maroon text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-maroon/20 hover:scale-[1.02] transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-maroon rounded-full flex items-center justify-center text-gold font-display font-bold text-xl">SK</div>
              <span className="font-display font-bold text-2xl tracking-tight text-maroon">Skanda Events</span>
            </div>
            <p className="text-gray-500 leading-relaxed">
              We Create You Celebrate..! Making your special moments unforgettable with elegance and tradition.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/skanda_._events" className="text-gray-400 hover:text-maroon transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-maroon transition-colors">Home</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-maroon transition-colors">Services</a></li>
              <li><a href="#work" className="text-gray-500 hover:text-maroon transition-colors">Our Work</a></li>
              <li><a href="#about" className="text-gray-500 hover:text-maroon transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-widest text-sm">Services</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-gray-500 hover:text-maroon transition-colors">Wedding Decoration</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-maroon transition-colors">Birthday Parties</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-maroon transition-colors">Food Stalls</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-maroon transition-colors">Balloon Decor</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-gray-500 mb-6 text-sm">Subscribe to get event tips and special offers.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email"
                className="bg-white border border-gray-200 rounded-xl px-4 py-2 w-full text-sm outline-none focus:border-maroon transition-colors"
              />
              <button className="bg-maroon text-white p-2 rounded-xl">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Skanda Events. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-gray-400 text-sm hover:text-maroon transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 text-sm hover:text-maroon transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
