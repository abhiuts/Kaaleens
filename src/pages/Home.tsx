import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck, Truck, RotateCcw, MessageCircle } from 'lucide-react';
import { products } from '../data/products';

export default function Home() {
  const bestSellers = products.slice(0, 4);

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center bg-stone-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/hero-carpet/1920/1080" 
            alt="Premium Handcrafted Carpets" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-stone-900/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="block text-[#D4AF37] uppercase tracking-[0.2em] text-sm md:text-base font-medium mb-4"
          >
            Comfort • Luxury • Durability
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-white font-bold leading-tight mb-8"
          >
            Premium Handcrafted Carpets for Modern Homes
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/collection" 
              className="w-full sm:w-auto bg-[#D4AF37] text-[#3E2723] px-8 py-4 rounded-sm font-semibold uppercase tracking-wider hover:bg-[#F3E5AB] transition-colors flex items-center justify-center"
            >
              Shop Now
            </Link>
            <Link 
              to="/collection" 
              className="w-full sm:w-auto bg-transparent border border-white text-white px-8 py-4 rounded-sm font-semibold uppercase tracking-wider hover:bg-white hover:text-[#3E2723] transition-colors flex items-center justify-center"
            >
              Explore Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-[#F5F5DC] py-8 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center justify-center space-y-2">
              <ShieldCheck className="text-[#D4AF37] w-8 h-8" />
              <h3 className="font-serif font-semibold text-[#3E2723]">Handmade Quality</h3>
              <p className="text-xs text-stone-600">Authentic craftsmanship</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2">
              <Star className="text-[#D4AF37] w-8 h-8" />
              <h3 className="font-serif font-semibold text-[#3E2723]">Affordable Luxury</h3>
              <p className="text-xs text-stone-600">Premium materials</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2">
              <Truck className="text-[#D4AF37] w-8 h-8" />
              <h3 className="font-serif font-semibold text-[#3E2723]">Fast Delivery</h3>
              <p className="text-xs text-stone-600">Free shipping across India</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2">
              <RotateCcw className="text-[#D4AF37] w-8 h-8" />
              <h3 className="font-serif font-semibold text-[#3E2723]">Easy Returns</h3>
              <p className="text-xs text-stone-600">7-day return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#3E2723] mb-4">Shop by Space</h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Living Room', image: 'https://picsum.photos/seed/cat-living/600/800' },
              { title: 'Bedroom', image: 'https://picsum.photos/seed/cat-bed/600/800' },
              { title: 'Office', image: 'https://picsum.photos/seed/cat-office/600/800' },
              { title: 'Handmade Kaaleens', image: 'https://picsum.photos/seed/cat-handmade/600/800' }
            ].map((category, index) => (
              <Link key={index} to={`/collection?category=${category.title.toLowerCase()}`} className="group relative h-96 overflow-hidden rounded-sm cursor-pointer">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end">
                  <h3 className="text-white font-serif text-2xl font-semibold">{category.title}</h3>
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-[#D4AF37] transition-colors">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#3E2723] mb-4">Best Sellers</h2>
              <div className="w-24 h-1 bg-[#D4AF37]"></div>
            </div>
            <Link to="/collection" className="hidden sm:flex items-center text-[#3E2723] font-medium hover:text-[#D4AF37] transition-colors uppercase tracking-wider text-sm">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map((product) => (
              <Link key={product.id} to={`/product/${product.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-stone-100 rounded-sm mb-4">
                  {product.discount > 0 && (
                    <div className="absolute top-4 left-4 z-10 bg-[#D4AF37] text-white text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-sm">
                      {product.discount}% OFF
                    </div>
                  )}
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Quick Add overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-white/90 backdrop-blur-sm text-[#3E2723] py-3 font-medium uppercase tracking-wider text-sm hover:bg-[#3E2723] hover:text-white transition-colors rounded-sm">
                      Quick View
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-[#D4AF37] text-sm">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                    ))}
                    <span className="text-stone-500 ml-2 text-xs">({product.reviews})</span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#3E2723] line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
                    {product.title}
                  </h3>
                  <div className="flex items-center space-x-3">
                    <span className="font-semibold text-lg text-[#3E2723]">₹{product.price.toLocaleString('en-IN')}</span>
                    {product.originalPrice > product.price && (
                      <span className="text-stone-400 line-through text-sm">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Link to="/collection" className="inline-flex items-center text-[#3E2723] font-medium hover:text-[#D4AF37] transition-colors uppercase tracking-wider text-sm border-b border-[#3E2723] pb-1">
              View All Collection <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Offer Banner */}
      <section className="py-16 bg-[#3E2723] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between bg-[#5D4037] p-8 md:p-12 rounded-sm border border-[#D4AF37]/30">
            <div className="mb-8 md:mb-0 md:pr-8">
              <span className="text-[#D4AF37] uppercase tracking-widest text-sm font-semibold mb-2 block">Limited Time Offer</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Flat 30% OFF</h2>
              <p className="text-stone-300 max-w-md">Upgrade your living space with our premium handcrafted kaaleens. Use code <span className="text-white font-bold bg-[#3E2723] px-2 py-1 rounded">LUXURY30</span> at checkout.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <Link to="/collection" className="bg-[#D4AF37] text-[#3E2723] px-8 py-4 rounded-sm font-semibold uppercase tracking-wider hover:bg-[#F3E5AB] transition-colors text-center whitespace-nowrap">
                Shop Sale
              </Link>
              <a href="https://wa.me/919876543210" className="bg-transparent border border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-sm font-semibold uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#3E2723] transition-colors flex items-center justify-center whitespace-nowrap">
                <MessageCircle size={20} className="mr-2" /> Inquire Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="py-20 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#3E2723] mb-4">Loved by Indian Homes</h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                location: "Mumbai",
                text: "The quality of the Persian rug I ordered is outstanding. It completely transformed my living room. The colors are vibrant and the texture is so soft.",
                image: "https://picsum.photos/seed/review1/400/400"
              },
              {
                name: "Rahul Verma",
                location: "Delhi",
                text: "I was skeptical about buying a carpet online, but Kaaleens exceeded my expectations. The delivery was fast, and the packaging was premium.",
                image: "https://picsum.photos/seed/review2/400/400"
              },
              {
                name: "Anjali Desai",
                location: "Bangalore",
                text: "Beautiful craftsmanship! You can tell it's handmade. Customer service was very helpful on WhatsApp when I was deciding on the size.",
                image: "https://picsum.photos/seed/review3/400/400"
              }
            ].map((review, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-stone-100">
                <div className="flex text-[#D4AF37] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-stone-600 italic mb-6">"{review.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                    <img src={review.image} alt={review.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-[#3E2723]">{review.name}</h4>
                    <p className="text-xs text-stone-500">{review.location} • Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
