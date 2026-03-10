"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, ArrowRight, Phone, Mail, Facebook, Instagram } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { setSearchQuery } from "@/store/productsSlice";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const unscrolledColorClass = isHomePage ? 'text-white hover:text-gray-200' : 'text-black hover:text-gray-600';
  
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const searchQuery = useSelector((state) => state.products.searchQuery);

  const filteredProducts = products.filter(product => 
    product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen || isSearchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen, isSearchOpen]);

  useEffect(() => {
  setIsMenuOpen(false);
  setIsSearchOpen(false);
}, [pathname]);

  return (
    <>
      {/* Main Header */}
      <header className="fixed w-full z-50 transition-all duration-300">
        <div className={`bg-black text-white text-[10px] sm:text-[11px] font-bold tracking-widest uppercase flex justify-between items-center transition-all duration-300 overflow-hidden ${isScrolled ? 'h-0 opacity-0' : 'h-10 opacity-100 px-6'}`}>
          <div className="hidden md:block w-1/3">Email: admin@zenbg.com.au</div>
          <div className="text-center w-full md:w-1/3">SHOWROOM BY APPOINTMENT - CONTACT US TO BOOK</div>
          <div className="hidden md:block w-1/3 text-right">Phone: 03 7068 7667</div>
        </div>

        <nav className={`py-5 transition-colors duration-300 ${isScrolled ? 'bg-black shadow-lg border-b border-[#B5A574]/20' : 'bg-transparent shadow-none'}`}>
          <div className="w-full px-6 lg:px-16 flex justify-between items-center h-14">
            
            {/* Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(true)} 
              className={`flex items-center space-x-4 transition-colors ${isScrolled ? 'text-[#B5A574] hover:text-[#d3c28c]' : unscrolledColorClass}`}
            >
              <Menu size={32} strokeWidth={1.5} />
              <span className="hidden sm:inline-block text-sm font-semibold tracking-[0.2em] relative top-[1px]">MENU</span>
            </button>

            {/* Center Logo */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2">
              <div className="flex text-[#B5A574] text-4xl md:text-5xl font-bold tracking-[0.5em] ml-[0.5em]">
                ZEN
              </div>
            </Link>

            {/* Right Search Button */}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)} 
              className={`transition-colors ${isScrolled ? 'text-[#B5A574] hover:text-[#d3c28c]' : unscrolledColorClass}`}
            >
              <Search size={28} strokeWidth={2} />
            </button>

          </div>
        </nav>
      </header>

      {/* Slide-out Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.4 }}
            className="fixed top-0 left-0 h-full w-full sm:w-[650px] md:w-[750px] bg-[#f4f2ef] z-[60] shadow-2xl flex flex-col"
          >
            <div className="pt-8 pr-8 pl-20 pb-4 flex-shrink-0"> 
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center text-[#B5A574] text-xs font-semibold tracking-widest hover:opacity-70 transition-opacity mb-8"
              >
                <X size={20} className="mr-2" /> CLOSE
              </button>
            </div>
            
            <div className="pl-20 pr-8 pb-12 overflow-y-auto flex-grow h-full hide-scrollbar">
              <nav className="flex flex-col space-y-6">
                <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-[#B5A574] text-3xl hover:translate-x-2 transition-transform">Home</Link>
                <Link href="/about" onClick={() => setIsMenuOpen(false)} className="text-[#B5A574] text-3xl hover:translate-x-2 transition-transform">About us</Link>
                <Link href="/services" onClick={() => setIsMenuOpen(false)} className="text-[#B5A574] text-3xl hover:translate-x-2 transition-transform">Our Process</Link>
                <Link href="/projects" onClick={() => setIsMenuOpen(false)} className="text-[#B5A574] text-3xl hover:translate-x-2 transition-transform">Projects</Link>
                <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="text-[#B5A574] text-3xl hover:translate-x-2 transition-transform">Book Showroom Appointment</Link>
                <Link href="#" onClick={() => setIsMenuOpen(false)} className="text-[#B5A574] text-3xl hover:translate-x-2 transition-transform">FAQ</Link>
                <Link href="/products" onClick={() => setIsMenuOpen(false)} className="text-[#B5A574] text-3xl hover:translate-x-2 transition-transform mt-6">Available Doors in Stock</Link>
                
                <Link href="/products" onClick={() => setIsMenuOpen(false)} className="flex items-center text-[#B5A574] text-3xl hover:translate-x-2 transition-transform group">
                  Iron Entry Doors <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                </Link>
                
                <Link href="/products" onClick={() => setIsMenuOpen(false)} className="flex items-center text-[#B5A574] text-3xl hover:translate-x-2 transition-transform group">
                  Steel Doors & Windows <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                </Link>

                <div className="pt-8 space-y-6">
                  <Link href="#" className="block text-[#B5A574] text-3xl hover:translate-x-2 transition-transform">Colour Finishes</Link>
                  <Link href="/product-care" onClick={() => setIsMenuOpen(false)} className="block text-[#B5A574] text-3xl hover:translate-x-2 transition-transform">Product Care</Link>
                  <Link href="/installation-guides" onClick={() => setIsMenuOpen(false)} className="block text-[#B5A574] text-3xl hover:translate-x-2 transition-transform">Installation Guides</Link>
                  <Link href="/contact" className="block text-[#B5A574] text-3xl hover:translate-x-2 transition-transform">Contact us</Link>
                  <Link href="#" className="block text-[#B5A574] text-3xl opacity-50 hover:opacity-100 hover:translate-x-2 transition-all">Account</Link>
                </div>

                <div className="pt-12 space-y-4 text-[#B5A574]">
                  <a href="tel:0370687667" className="flex items-center hover:opacity-70 transition-opacity">
                    <Phone className="w-5 h-5 mr-3" />
                    03 7068 7667
                  </a>
                  <a href="mailto:admin@zenbg.com.au" className="flex items-center hover:opacity-70 transition-opacity">
                    <Mail className="w-5 h-5 mr-3" />
                    admin@zenbg.com.au
                  </a>
                  
                  <div className="flex space-x-6 pt-6 pb-8">
                    <a href="#" className="hover:opacity-70 transition-opacity"><Facebook className="w-5 h-5" /></a>
                    <a href="#" className="hover:opacity-70 transition-opacity"><Instagram className="w-5 h-5" /></a>
                  </div>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop for Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-black/60 z-[55] backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-0 w-full bg-black/95 z-40 border-b border-[#B5A574]/30 shadow-2xl py-12 px-6 backdrop-blur-md"
          >
            <div className="container mx-auto max-w-4xl">
              <div className="relative mb-12">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-[#B5A574]" size={28} />
                <input 
                  type="text"
                  placeholder="SEARCH PRODUCTS..."
                  value={searchQuery}
                  onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                  className="w-full bg-transparent border-b-2 border-[#B5A574]/50 py-4 pl-12 text-[#B5A574] text-2xl tracking-widest focus:outline-none focus:border-[#B5A574] placeholder-[#B5A574]/50"
                  autoFocus
                />
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[#B5A574] hover:text-white"
                >
                  <X size={28} />
                </button>
              </div>

              {searchQuery.trim() !== '' && (
                <div className="bg-[#111] border border-[#B5A574]/20 p-6 rounded-md max-h-[50vh] overflow-y-auto">
                  <h3 className="text-[#B5A574] text-xs font-bold tracking-[0.2em] mb-6 uppercase">Results</h3>
                  {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {filteredProducts.map(product => (
                        <Link 
                          key={product.id} 
                          href={`/products`}
                          onClick={() => setIsSearchOpen(false)}
                          className="flex items-center space-x-4 p-3 hover:bg-[#B5A574]/10 rounded transition-colors group"
                        >
                          <div className="relative w-16 h-16 bg-neutral-800 flex-shrink-0">
                            <Image src={product.image} alt={product.title} fill className="object-cover" />
                          </div>
                          <div>
                            <h4 className="text-[#B5A574] font-semibold tracking-wider group-hover:text-white transition-colors">{product.title}</h4>
                            <p className="text-neutral-500 text-xs mt-1">{product.category}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="text-neutral-500 text-sm">No products found matching "{searchQuery}"</p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
