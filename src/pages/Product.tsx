import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, Truck, RotateCcw, MessageCircle, ChevronRight, ChevronLeft, Minus, Plus } from 'lucide-react';
import { products } from '../data/products';
import { motion, AnimatePresence } from 'framer-motion';

export default function Product() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id) || products[0];
  
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const nextImage = () => setActiveImage((prev) => (prev + 1) % product.images.length);
  const prevImage = () => setActiveImage((prev) => (prev - 1 + product.images.length) % product.images.length);

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <nav className="text-xs sm:text-sm text-stone-500 uppercase tracking-wider">
          <ol className="list-none p-0 inline-flex flex-wrap items-center">
            <li className="flex items-center">
              <Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
              <ChevronRight size={14} className="mx-2" />
            </li>
            <li className="flex items-center">
              <Link to="/collection" className="hover:text-[#D4AF37] transition-colors">Collection</Link>
              <ChevronRight size={14} className="mx-2" />
            </li>
            <li className="flex items-center text-[#3E2723] font-medium truncate max-w-[150px] sm:max-w-xs">
              {product.title}
            </li>
          </ol>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Image Gallery */}
          <div className="lg:w-1/2 flex flex-col-reverse lg:flex-row gap-4 lg:gap-6">
            {/* Thumbnails */}
            <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible hide-scrollbar pb-2 lg:pb-0">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative flex-shrink-0 w-20 h-24 sm:w-24 sm:h-32 rounded-sm overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-[#D4AF37] opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.title} thumbnail ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
            
            {/* Main Image */}
            <div className="relative flex-1 aspect-[4/5] bg-stone-100 rounded-sm overflow-hidden group">
              {product.discount > 0 && (
                <div className="absolute top-6 left-6 z-10 bg-[#D4AF37] text-white text-sm font-bold px-4 py-1.5 uppercase tracking-wider rounded-sm">
                  {product.discount}% OFF
                </div>
              )}
              
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={product.images[activeImage]}
                  alt={product.title}
                  className={`w-full h-full object-cover transition-transform duration-500 ${isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'}`}
                  onClick={() => setIsZoomed(!isZoomed)}
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button 
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[#3E2723] hover:bg-[#D4AF37] hover:text-white transition-colors opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[#3E2723] hover:bg-[#D4AF37] hover:text-white transition-colors opacity-0 group-hover:opacity-100"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:w-1/2 flex flex-col pt-2 lg:pt-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#3E2723] mb-4 leading-tight">
              {product.title}
            </h1>
            
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-stone-500 text-sm font-medium underline decoration-stone-300 underline-offset-4 cursor-pointer hover:text-[#3E2723]">
                {product.reviews} Reviews
              </span>
            </div>

            <div className="flex items-end space-x-4 mb-8">
              <span className="text-3xl font-semibold text-[#3E2723]">₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice > product.price && (
                <span className="text-xl text-stone-400 line-through mb-1">₹{product.originalPrice.toLocaleString('en-IN')}</span>
              )}
              <span className="text-sm text-stone-500 mb-1.5 ml-2">(Incl. of all taxes)</span>
            </div>

            {/* Urgency */}
            <div className="bg-[#F3E5AB]/30 border border-[#D4AF37]/30 rounded-sm p-4 mb-8 flex items-center">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse mr-3"></div>
              <p className="text-sm font-medium text-[#3E2723]">
                Hurry! Only <span className="font-bold text-red-600">{product.inStock} left</span> in stock.
              </p>
            </div>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#3E2723]">Select Size</h3>
                <button className="text-xs text-stone-500 underline underline-offset-4 hover:text-[#D4AF37]">Size Guide</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {product.sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 px-4 text-sm font-medium rounded-sm border transition-all ${
                      selectedSize === size 
                        ? 'border-[#3E2723] bg-[#3E2723] text-white shadow-md' 
                        : 'border-stone-300 text-stone-700 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border border-stone-300 rounded-sm h-14 w-full sm:w-32">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-full flex items-center justify-center text-stone-500 hover:text-[#3E2723] transition-colors"
                >
                  <Minus size={18} />
                </button>
                <span className="flex-1 text-center font-medium text-[#3E2723]">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.inStock, quantity + 1))}
                  className="w-10 h-full flex items-center justify-center text-stone-500 hover:text-[#3E2723] transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
              
              <button className="flex-1 bg-[#3E2723] text-white h-14 rounded-sm font-semibold uppercase tracking-wider hover:bg-[#5D4037] transition-colors shadow-lg shadow-stone-900/10">
                Add to Cart
              </button>
            </div>

            {/* Buy Now & WhatsApp */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="flex-1 bg-[#D4AF37] text-[#3E2723] h-14 rounded-sm font-semibold uppercase tracking-wider hover:bg-[#F3E5AB] transition-colors shadow-lg shadow-[#D4AF37]/20">
                Buy It Now
              </button>
              <a 
                href={`https://wa.me/919876543210?text=Hi, I'm interested in the ${product.title} (${selectedSize})`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-white border-2 border-[#25D366] text-[#25D366] h-14 rounded-sm font-semibold uppercase tracking-wider hover:bg-[#25D366] hover:text-white transition-colors flex items-center justify-center"
              >
                <MessageCircle size={20} className="mr-2" /> WhatsApp Inquiry
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-stone-200 mb-10">
              <div className="flex flex-col items-center text-center space-y-2">
                <ShieldCheck className="text-[#D4AF37] w-6 h-6" />
                <span className="text-xs font-medium text-stone-600 uppercase tracking-wider">Secure Payment</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <Truck className="text-[#D4AF37] w-6 h-6" />
                <span className="text-xs font-medium text-stone-600 uppercase tracking-wider">COD Available</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <RotateCcw className="text-[#D4AF37] w-6 h-6" />
                <span className="text-xs font-medium text-stone-600 uppercase tracking-wider">Easy Returns</span>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#3E2723] mb-4">Product Details</h3>
              <ul className="space-y-3 mb-6">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-[#D4AF37] mr-3 mt-1">•</span>
                    <span className="text-stone-600 leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="bg-stone-50 p-4 rounded-sm border border-stone-100">
                <div className="flex justify-between py-2 border-b border-stone-200">
                  <span className="text-sm text-stone-500">Material</span>
                  <span className="text-sm font-medium text-[#3E2723]">{product.material}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-stone-200">
                  <span className="text-sm text-stone-500">Origin</span>
                  <span className="text-sm font-medium text-[#3E2723]">Handcrafted in India</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-sm text-stone-500">Care</span>
                  <span className="text-sm font-medium text-[#3E2723]">Professional cleaning recommended</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Customers Also Bought */}
        <div className="mt-24 border-t border-stone-200 pt-16">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#3E2723] mb-8 text-center">Customers Also Bought</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.filter(p => p.id !== product.id).slice(0, 4).map((relatedProduct) => (
              <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-stone-100 rounded-sm mb-4">
                  {relatedProduct.discount > 0 && (
                    <div className="absolute top-4 left-4 z-10 bg-[#D4AF37] text-white text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-sm">
                      {relatedProduct.discount}% OFF
                    </div>
                  )}
                  <img 
                    src={relatedProduct.image} 
                    alt={relatedProduct.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-white/90 backdrop-blur-sm text-[#3E2723] py-3 font-medium uppercase tracking-wider text-sm hover:bg-[#3E2723] hover:text-white transition-colors rounded-sm">
                      Quick View
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-[#D4AF37] text-sm">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < Math.floor(relatedProduct.rating) ? "currentColor" : "none"} />
                    ))}
                    <span className="text-stone-500 ml-2 text-xs">({relatedProduct.reviews})</span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#3E2723] line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
                    {relatedProduct.title}
                  </h3>
                  <div className="flex items-center space-x-3">
                    <span className="font-semibold text-lg text-[#3E2723]">₹{relatedProduct.price.toLocaleString('en-IN')}</span>
                    {relatedProduct.originalPrice > relatedProduct.price && (
                      <span className="text-stone-400 line-through text-sm">₹{relatedProduct.originalPrice.toLocaleString('en-IN')}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      
      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-stone-200 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] md:hidden z-40 flex gap-3">
        <button className="flex-1 bg-[#3E2723] text-white h-12 rounded-sm font-semibold uppercase tracking-wider text-sm">
          Add to Cart
        </button>
        <button className="flex-1 bg-[#D4AF37] text-[#3E2723] h-12 rounded-sm font-semibold uppercase tracking-wider text-sm">
          Buy Now
        </button>
      </div>
    </div>
  );
}
