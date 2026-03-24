import { Link, Outlet, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Phone, Mail, MapPin, Search, User, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [hasShownPopup, setHasShownPopup] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownPopup) {
        setShowExitPopup(true);
        setHasShownPopup(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShownPopup]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/collection' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-stone-800 bg-[#FDFBF7]">
      {/* Exit Intent Popup */}
      <AnimatePresence>
        {showExitPopup && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setShowExitPopup(false)}
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white max-w-2xl w-full rounded-sm shadow-2xl overflow-hidden flex flex-col md:flex-row relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  onClick={() => setShowExitPopup(false)}
                  className="absolute top-4 right-4 z-10 text-stone-500 hover:text-[#3E2723] bg-white/50 rounded-full p-1"
                >
                  <X size={20} />
                </button>
                <div className="md:w-1/2 h-48 md:h-auto relative">
                  <img src="https://picsum.photos/seed/exit-popup/600/800" alt="Special Offer" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3E2723]/80 to-transparent flex items-end p-6">
                    <span className="text-white font-serif text-2xl font-bold">Wait! Before you go...</span>
                  </div>
                </div>
                <div className="md:w-1/2 p-8 flex flex-col justify-center bg-[#FDFBF7]">
                  <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold mb-2">Exclusive Offer</span>
                  <h3 className="text-3xl font-serif font-bold text-[#3E2723] mb-4">Get 10% Extra Off</h3>
                  <p className="text-stone-600 mb-6 text-sm leading-relaxed">
                    Sign up for our newsletter and get an additional 10% off your first premium kaaleen purchase.
                  </p>
                  <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setShowExitPopup(false); }}>
                    <input 
                      type="email" 
                      placeholder="Enter your email address" 
                      className="w-full border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                      required
                    />
                    <button type="submit" className="w-full bg-[#3E2723] text-white py-3 rounded-sm font-semibold uppercase tracking-wider text-sm hover:bg-[#5D4037] transition-colors">
                      Claim My Discount
                    </button>
                  </form>
                  <button onClick={() => setShowExitPopup(false)} className="mt-4 text-xs text-stone-500 underline hover:text-[#3E2723]">
                    No thanks, I'll pay full price
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Top Announcement Bar */}
      <div className="bg-[#3E2723] text-[#F3E5AB] text-xs sm:text-sm py-2 px-4 text-center font-medium tracking-wide">
        FLAT 30% OFF ON ALL PREMIUM CARPETS | FREE SHIPPING ACROSS INDIA
      </div>

      {/* Navbar */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 -ml-2 text-stone-600 hover:text-[#3E2723]"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#3E2723]">
              KAALEENS
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-sm uppercase tracking-wider font-medium transition-colors hover:text-[#D4AF37] ${
                  location.pathname === link.path ? 'text-[#D4AF37]' : 'text-stone-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4 sm:space-x-6 text-stone-600">
            <button className="hover:text-[#D4AF37] transition-colors hidden sm:block">
              <Search size={20} />
            </button>
            <button className="hover:text-[#D4AF37] transition-colors hidden sm:block">
              <User size={20} />
            </button>
            <Link to="/cart" className="hover:text-[#D4AF37] transition-colors relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-[#FDFBF7] z-50 shadow-xl flex flex-col md:hidden"
            >
              <div className="p-5 flex justify-between items-center border-b border-stone-200">
                <span className="font-serif text-2xl font-bold text-[#3E2723]">KAALEENS</span>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 text-stone-500">
                  <X size={24} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-6 px-5 flex flex-col space-y-6">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    to={link.path}
                    className={`text-lg uppercase tracking-wider font-medium ${
                      location.pathname === link.path ? 'text-[#D4AF37]' : 'text-stone-800'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="p-5 border-t border-stone-200 bg-stone-50">
                <a href="https://wa.me/919876543210" className="flex items-center justify-center space-x-2 w-full bg-[#25D366] text-white py-3 rounded-md font-medium">
                  <MessageCircle size={20} />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#3E2723] text-stone-300 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="font-serif text-2xl font-bold text-white mb-6">KAALEENS</h3>
              <p className="text-sm leading-relaxed mb-6 text-stone-400">
                Premium handcrafted carpets and rugs for modern Indian homes. Bringing centuries of craftsmanship to your living spaces.
              </p>
              <div className="flex space-x-4">
                {/* Social Icons Placeholders */}
                <div className="w-8 h-8 rounded-full bg-stone-700 flex items-center justify-center hover:bg-[#D4AF37] transition-colors cursor-pointer text-white">F</div>
                <div className="w-8 h-8 rounded-full bg-stone-700 flex items-center justify-center hover:bg-[#D4AF37] transition-colors cursor-pointer text-white">I</div>
                <div className="w-8 h-8 rounded-full bg-stone-700 flex items-center justify-center hover:bg-[#D4AF37] transition-colors cursor-pointer text-white">P</div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-medium uppercase tracking-wider mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/collection" className="hover:text-[#D4AF37] transition-colors">Shop All Carpets</Link></li>
                <li><Link to="/collection?category=living" className="hover:text-[#D4AF37] transition-colors">Living Room</Link></li>
                <li><Link to="/collection?category=bedroom" className="hover:text-[#D4AF37] transition-colors">Bedroom</Link></li>
                <li><Link to="/about" className="hover:text-[#D4AF37] transition-colors">Our Story</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-white font-medium uppercase tracking-wider mb-6">Support</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Contact Us</Link></li>
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Returns & Exchanges</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Care Instructions</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-medium uppercase tracking-wider mb-6">Contact</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start space-x-3">
                  <MapPin size={18} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <span>123 Heritage Loom Street, Jaipur, Rajasthan 302001, India</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone size={18} className="text-[#D4AF37] flex-shrink-0" />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail size={18} className="text-[#D4AF37] flex-shrink-0" />
                  <span>hello@kaaleens.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-stone-700 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500">
            <p>&copy; {new Date().getFullYear()} Kaaleens. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4 opacity-50 grayscale" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/200px-Mastercard-logo.svg.png" alt="Mastercard" className="h-4 opacity-50 grayscale" />
              <span className="font-bold border border-stone-500 px-2 rounded text-stone-400">UPI</span>
              <span className="font-bold border border-stone-500 px-2 rounded text-stone-400">COD</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
