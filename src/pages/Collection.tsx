import { useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Filter, ChevronDown, Star, X } from 'lucide-react';
import { products } from '../data/products';
import { motion, AnimatePresence } from 'framer-motion';

export default function Collection() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('best-selling');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const location = useLocation();

  // Extract category from URL if present
  useMemo(() => {
    const searchParams = new URLSearchParams(location.search);
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [location.search]);

  const categories = ['Living Room', 'Bedroom', 'Office', 'Handmade Kaaleens'];
  const materials = ['Wool', 'Silk', 'Cotton', 'Jute', 'Synthetic'];
  const sizes = ['3x5 ft', '4x6 ft', '5x8 ft', '6x9 ft', '8x10 ft', '9x12 ft'];

  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    if (selectedCategory) {
      result = result.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    if (sortBy === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }
    
    return result;
  }, [sortBy, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="text-sm text-stone-500 mb-8 uppercase tracking-wider">
        <ol className="list-none p-0 inline-flex">
          <li className="flex items-center">
            <Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
            <span className="mx-2">/</span>
          </li>
          <li className="flex items-center text-[#3E2723] font-medium">
            Collection
          </li>
        </ol>
      </nav>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-stone-200 pb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#3E2723] mb-4">
            {selectedCategory ? selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1) : 'All Carpets'}
          </h1>
          <p className="text-stone-600 max-w-2xl">
            Discover our premium collection of handcrafted carpets and kaaleens. Designed to bring luxury, comfort, and timeless elegance to your modern Indian home.
          </p>
        </div>
        
        <div className="mt-8 md:mt-0 flex items-center space-x-4 w-full md:w-auto">
          <button 
            className="md:hidden flex-1 flex items-center justify-center border border-stone-300 py-3 px-4 rounded-sm text-sm font-medium uppercase tracking-wider text-[#3E2723]"
            onClick={() => setIsFilterOpen(true)}
          >
            <Filter size={18} className="mr-2" /> Filters
          </button>
          
          <div className="relative flex-1 md:w-64">
            <select 
              className="w-full appearance-none border border-stone-300 py-3 pl-4 pr-10 rounded-sm text-sm font-medium uppercase tracking-wider text-[#3E2723] bg-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="best-selling">Best Selling</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-10">
            {/* Categories */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#3E2723] mb-6 border-b border-stone-200 pb-2">Categories</h3>
              <ul className="space-y-4">
                <li>
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className={`text-sm hover:text-[#D4AF37] transition-colors ${!selectedCategory ? 'text-[#D4AF37] font-semibold' : 'text-stone-600'}`}
                  >
                    All Carpets
                  </button>
                </li>
                {categories.map(category => (
                  <li key={category}>
                    <button 
                      onClick={() => setSelectedCategory(category)}
                      className={`text-sm hover:text-[#D4AF37] transition-colors ${selectedCategory?.toLowerCase() === category.toLowerCase() ? 'text-[#D4AF37] font-semibold' : 'text-stone-600'}`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Material */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#3E2723] mb-6 border-b border-stone-200 pb-2">Material</h3>
              <ul className="space-y-4">
                {materials.map(material => (
                  <li key={material} className="flex items-center">
                    <input type="checkbox" id={`mat-${material}`} className="w-4 h-4 rounded-sm border-stone-300 text-[#D4AF37] focus:ring-[#D4AF37]" />
                    <label htmlFor={`mat-${material}`} className="ml-3 text-sm text-stone-600 cursor-pointer">{material}</label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Size */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#3E2723] mb-6 border-b border-stone-200 pb-2">Size</h3>
              <div className="grid grid-cols-2 gap-3">
                {sizes.map(size => (
                  <button key={size} className="border border-stone-200 py-2 text-xs text-stone-600 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors rounded-sm">
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Filter Drawer */}
        <AnimatePresence>
          {isFilterOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-50 md:hidden"
                onClick={() => setIsFilterOpen(false)}
              />
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-[#FDFBF7] z-50 shadow-xl flex flex-col md:hidden"
              >
                <div className="p-5 flex justify-between items-center border-b border-stone-200">
                  <span className="font-serif text-xl font-bold text-[#3E2723]">Filters</span>
                  <button onClick={() => setIsFilterOpen(false)} className="p-2 text-stone-500">
                    <X size={24} />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-6 space-y-10">
                  {/* Categories Mobile */}
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-[#3E2723] mb-4">Categories</h3>
                    <ul className="space-y-4">
                      <li>
                        <button 
                          onClick={() => { setSelectedCategory(null); setIsFilterOpen(false); }}
                          className={`text-sm ${!selectedCategory ? 'text-[#D4AF37] font-semibold' : 'text-stone-600'}`}
                        >
                          All Carpets
                        </button>
                      </li>
                      {categories.map(category => (
                        <li key={category}>
                          <button 
                            onClick={() => { setSelectedCategory(category); setIsFilterOpen(false); }}
                            className={`text-sm ${selectedCategory?.toLowerCase() === category.toLowerCase() ? 'text-[#D4AF37] font-semibold' : 'text-stone-600'}`}
                          >
                            {category}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Material Mobile */}
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-[#3E2723] mb-4">Material</h3>
                    <ul className="space-y-4">
                      {materials.map(material => (
                        <li key={material} className="flex items-center">
                          <input type="checkbox" id={`mobile-mat-${material}`} className="w-4 h-4 rounded-sm border-stone-300 text-[#D4AF37] focus:ring-[#D4AF37]" />
                          <label htmlFor={`mobile-mat-${material}`} className="ml-3 text-sm text-stone-600">{material}</label>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="p-5 border-t border-stone-200 bg-white">
                  <button 
                    onClick={() => setIsFilterOpen(false)}
                    className="w-full bg-[#3E2723] text-white py-4 rounded-sm font-semibold uppercase tracking-wider text-sm"
                  >
                    Apply Filters
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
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
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-2xl font-serif text-[#3E2723] mb-4">No products found</h3>
              <p className="text-stone-600 mb-8">Try adjusting your filters or category selection.</p>
              <button 
                onClick={() => setSelectedCategory(null)}
                className="bg-[#3E2723] text-white px-8 py-3 rounded-sm font-semibold uppercase tracking-wider text-sm"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
