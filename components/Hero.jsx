"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const images = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop"
];

const variants = {
  enter: (direction) => {
    return {
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    };
  },
  center: {
    z: 1,
    x: 0,
    opacity: 1
  },
  exit: (direction) => {
    return {
      z: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    };
  }
};

export default function Hero() {
  const [[page, direction], setPage] = useState([0, 0]);

  const imageIndex = Math.abs(page % images.length);

  const paginate = (newDirection) => {
    setPage([page + newDirection, newDirection]);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 6000);
    return () => clearInterval(timer);
  }, [page]);

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden w-full bg-neutral-900">
      
      {/* Animated Background Carousel */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${images[imageIndex]}')` }}
        >
          <div className="absolute inset-0 bg-neutral-950/40"></div>
        </motion.div>
      </AnimatePresence>

      {/* Main Content */}
      <div className="container relative z-10 mx-auto px-6 text-center text-white flex flex-col items-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pointer-events-auto"
        >
          <span className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase mb-4 block text-neutral-300">
            Australian Made luxury
          </span>
          <h1 className="text-4xl md:text-7xl font-extrabold tracking-widest uppercase mb-6 leading-tight max-w-4xl font-sans">
            Make a Statement
          </h1>
          <p className="text-base md:text-xl text-neutral-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Custom designed steel doors, steel windows, and architectural iron entry doors. Compliant to Australian Standards.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              href="/products" 
              className="px-10 py-4 bg-white text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-neutral-200 transition-colors duration-300"
            >
              Explore Products
            </Link>
            <Link 
              href="/contact" 
              className="px-10 py-4 border border-white text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-colors duration-300"
            >
              Get a Quote
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Carousel Navigation Arrows */}
      <button
        className="absolute left-4 md:left-8 z-20 text-white p-3 rounded-full bg-black/20 hover:bg-black/60 transition-colors backdrop-blur-sm"
        onClick={() => paginate(-1)}
        aria-label="Previous Image"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 md:w-8 md:h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      <button
        className="absolute right-4 md:right-8 z-20 text-white p-3 rounded-full bg-black/20 hover:bg-black/60 transition-colors backdrop-blur-sm"
        onClick={() => paginate(1)}
        aria-label="Next Image"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 md:w-8 md:h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent opacity-70"></div>
      </motion.div>
    </div>
  );
}
