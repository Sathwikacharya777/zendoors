"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section className="py-24 bg-neutral-100 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto bg-white p-12 md:p-16 shadow-2xl border border-neutral-200"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase block mb-4">Start Your Project</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-widest uppercase mb-6 font-sans">Ready to make a statement?</h2>
          <p className="text-base text-neutral-600 mb-10 leading-relaxed max-w-xl mx-auto">
            Contact us today for a free estimate on your custom steel doors, steel windows, or iron entry doors. Let's bring your vision to life.
          </p>
          <Link 
            href="/contact" 
            className="inline-block px-10 py-5 bg-black text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-neutral-800 transition-colors duration-300 w-full sm:w-auto"
          >
            Get a Free Quote
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
