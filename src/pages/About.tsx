import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center bg-stone-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/about-hero/1920/1080" 
            alt="Kaaleens Artisans" 
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-stone-900/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-serif text-white font-bold leading-tight mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-stone-200 font-medium"
          >
            Weaving heritage, luxury, and comfort into every thread since 1985.
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#3E2723] mb-6">A Legacy of Craftsmanship</h2>
              <div className="w-16 h-1 bg-[#D4AF37] mb-8"></div>
              
              <div className="space-y-6 text-stone-600 leading-relaxed">
                <p>
                  Kaaleens was born from a deep-rooted passion for traditional Indian artistry and a vision to bring premium, handcrafted carpets to modern homes across the globe. What started as a small family business in the heart of Rajasthan has grown into a trusted brand synonymous with luxury and durability.
                </p>
                <p>
                  For over three decades, we have worked directly with master artisans, ensuring that every knot, weave, and dye reflects centuries of inherited skill. We believe that a carpet is not just a piece of decor; it's the soul of a room, a silent witness to family memories, and a legacy passed down through generations.
                </p>
                <p>
                  Our commitment goes beyond aesthetics. We source the finest natural materials—from New Zealand wool to pure Kashmiri silk—to create masterpieces that are as sustainable as they are beautiful.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://picsum.photos/seed/about1/400/500" 
                alt="Artisan weaving" 
                className="w-full h-full object-cover rounded-sm shadow-md"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://picsum.photos/seed/about2/400/500" 
                alt="Dyeing process" 
                className="w-full h-full object-cover rounded-sm shadow-md translate-y-8"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#F5F5DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#3E2723] mb-4">Our Core Values</h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="bg-white p-8 rounded-sm shadow-sm border border-stone-100">
              <div className="w-16 h-16 bg-[#F3E5AB] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-serif font-bold text-[#3E2723]">01</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#3E2723] mb-4">Uncompromising Quality</h3>
              <p className="text-stone-600">We use only the finest materials and rigorous quality checks to ensure your kaaleen lasts a lifetime.</p>
            </div>
            
            <div className="bg-white p-8 rounded-sm shadow-sm border border-stone-100">
              <div className="w-16 h-16 bg-[#F3E5AB] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-serif font-bold text-[#3E2723]">02</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#3E2723] mb-4">Artisan Empowerment</h3>
              <p className="text-stone-600">We practice fair trade, ensuring our weavers receive fair wages and work in safe, supportive environments.</p>
            </div>
            
            <div className="bg-white p-8 rounded-sm shadow-sm border border-stone-100">
              <div className="w-16 h-16 bg-[#F3E5AB] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-serif font-bold text-[#3E2723]">03</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#3E2723] mb-4">Customer Trust</h3>
              <p className="text-stone-600">Transparency, easy returns, and dedicated support. Your satisfaction is the foundation of our business.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
