"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import instagramData from '@/data/instagram.json';

export default function InstagramSection() {
  const [selectedPost, setSelectedPost] = useState(null);

  const handleNext = (e) => {
    e.stopPropagation();
    if (selectedPost !== null) {
      if (selectedPost < instagramData.length - 1) {
        setSelectedPost(selectedPost + 1);
      } else {
        setSelectedPost(0);
      }
    }
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    if (selectedPost !== null) {
      if (selectedPost > 0) {
        setSelectedPost(selectedPost - 1);
      } else {
        setSelectedPost(instagramData.length - 1);
      }
    }
  };

  const handleClose = () => {
    setSelectedPost(null);
  };

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext(e);
      if (e.key === 'ArrowLeft') handlePrev(e);
    };
    if (selectedPost !== null) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [selectedPost]);

  return (
    <section className="py-24 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-4xl font-semibold tracking-wide font-sans mb-8">
          Check out our Instagram
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 w-full">
        {instagramData.map((post, index) => (
          <div 
            key={post.id} 
            className="relative aspect-square cursor-pointer group bg-neutral-100"
            onClick={() => setSelectedPost(index)}
          >
            <Image 
              src={post.image} 
              alt={`Instagram post ${index + 1}`} 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 16vw"
            />
            {/* Instagram Icon Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedPost !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 md:p-12"
            onClick={handleClose}
          >
            {/* Close Button */}
            <button 
              className="absolute top-6 right-6 text-white p-2 hover:bg-white/10 rounded-full transition-colors z-50"
              onClick={handleClose}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Left Arrow */}
            <button 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-3 hover:bg-white/10 rounded-full transition-colors z-50 hidden md:block"
              onClick={handlePrev}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>

            {/* Right Arrow */}
            <button 
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-3 hover:bg-white/10 rounded-full transition-colors z-50 hidden md:block"
              onClick={handleNext}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>

            {/* Modal Content container */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-md overflow-hidden max-w-6xl w-full max-h-[90vh] flex flex-col md:flex-row relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Side */}
              <div className="w-full md:w-[60%] lg:w-[65%] relative bg-black flex items-center justify-center min-h-[40vh] md:min-h-0 bg-neutral-100">
                <div className="relative w-full h-full aspect-square md:aspect-auto">
                    <Image 
                    src={instagramData[selectedPost].image} 
                    alt="Instagram Post" 
                    fill 
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 65vw"
                    />
                </div>
              </div>

              {/* Detail Side */}
              <div className="w-full md:w-[40%] lg:w-[35%] flex flex-col h-auto md:h-auto max-h-[50vh] md:max-h-none overflow-y-auto">
                {/* Header */}
                <div className="p-4 border-b border-gray-200 flex items-center space-x-3 sticky top-0 bg-white z-10">
                  <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px] font-bold tracking-widest">ZEN</span>
                  </div>
                  <span className="font-bold text-sm text-black">zendoorswindows</span>
                </div>
                
                {/* Caption content */}
                <div className="p-4 flex-grow text-sm text-gray-800 break-words whitespace-pre-wrap leading-relaxed">
                  {instagramData[selectedPost].caption}
                </div>

                {/* Footer date */}
                <div className="p-4 text-xs text-gray-500 uppercase tracking-wide border-t border-gray-100">
                  {instagramData[selectedPost].date}
                </div>
              </div>

              {/* Mobile Arrows inside modal for better usability on small screens */}
              <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-2 md:hidden pointer-events-none">
                 <button className="bg-white/50 backdrop-blur pointer-events-auto p-2 rounded-full shadow-lg" onClick={handlePrev}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="black" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                 </button>
                 <button className="bg-white/50 backdrop-blur pointer-events-auto p-2 rounded-full shadow-lg" onClick={handleNext}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="black" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                 </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
