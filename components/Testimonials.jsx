"use client";
import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    text: "The iron entry door we got from Zen Doors completely transformed our home's facade. The quality and craftsmanship are exceptional.",
    role: "Homeowner, Melbourne"
  },
  {
    id: 2,
    name: "David Chen",
    text: "As an architect, I appreciate the precise engineering of the W40 steel windows. They met all AS2047 standards and look stunning.",
    role: "Architect, Sydney"
  },
  {
    id: 3,
    name: "Emma Thompson",
    text: "We installed the steel frame bifold doors leading to our alfresco area. It created the perfect indoor-outdoor flow we were looking for.",
    role: "Homeowner, Brisbane"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-neutral-900 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase block mb-4">Reviews</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-widest uppercase font-sans">What Our Clients Say</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-neutral-800 p-10 flex flex-col h-full border-t-2 border-neutral-700 hover:border-white transition-colors duration-300"
            >
              <div className="flex text-yellow-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-neutral-300 mb-8 italic flex-grow text-sm leading-relaxed">"{testimonial.text}"</p>
              <div>
                <p className="font-bold tracking-widest uppercase text-sm">{testimonial.name}</p>
                <p className="text-neutral-500 text-xs mt-1">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
