import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-stone-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/contact-hero/1920/1080" 
            alt="Contact Kaaleens" 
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
            Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-stone-200 font-medium"
          >
            We're here to help you find the perfect carpet for your home.
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#3E2723] mb-6">Get in Touch</h2>
              <div className="w-16 h-1 bg-[#D4AF37] mb-8"></div>
              
              <p className="text-stone-600 leading-relaxed mb-12">
                Whether you have a question about our collections, need help with sizing, or want to inquire about custom orders, our team is ready to assist you.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#F3E5AB] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#3E2723]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl text-[#3E2723] mb-1">Call Us</h3>
                    <p className="text-stone-600 mb-2">+91 98765 43210</p>
                    <p className="text-sm text-stone-500">Mon-Sat, 10:00 AM - 7:00 PM (IST)</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#F3E5AB] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#3E2723]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl text-[#3E2723] mb-1">Email Us</h3>
                    <p className="text-stone-600 mb-2">hello@kaaleens.com</p>
                    <p className="text-sm text-stone-500">We aim to reply within 24 hours.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#F3E5AB] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#3E2723]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl text-[#3E2723] mb-1">Visit Our Studio</h3>
                    <p className="text-stone-600 mb-2">123 Heritage Loom Street,<br/>Jaipur, Rajasthan 302001, India</p>
                    <p className="text-sm text-stone-500">By appointment only.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-[#F5F5DC] rounded-sm border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#3E2723] mb-2">Need an instant reply?</h3>
                  <p className="text-sm text-stone-600">Chat with our experts on WhatsApp.</p>
                </div>
                <a 
                  href="https://wa.me/919876543210" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-4 sm:mt-0 bg-[#25D366] text-white px-6 py-3 rounded-sm font-semibold uppercase tracking-wider hover:bg-[#128C7E] transition-colors flex items-center whitespace-nowrap"
                >
                  <MessageCircle size={20} className="mr-2" /> WhatsApp Us
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 md:p-10 rounded-sm shadow-lg border border-stone-100">
              <h3 className="text-2xl font-serif font-bold text-[#3E2723] mb-6">Send a Message</h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-stone-700 mb-2">First Name *</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-stone-700 mb-2">Last Name *</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-stone-700 mb-2">Subject *</label>
                  <select 
                    id="subject" 
                    className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent bg-white"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="product">Product Inquiry</option>
                    <option value="order">Order Status</option>
                    <option value="custom">Custom Carpet Request</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">Message *</label>
                  <textarea 
                    id="message" 
                    rows={5}
                    className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent resize-none"
                    placeholder="How can we help you?"
                    required
                  ></textarea>
                </div>

                <button 
                  type="button" 
                  className="w-full bg-[#3E2723] text-white px-6 py-4 rounded-sm font-semibold uppercase tracking-wider hover:bg-[#5D4037] transition-colors flex items-center justify-center"
                >
                  <Send size={20} className="mr-2" /> Send Message
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}
