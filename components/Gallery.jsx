import React from 'react';
import Image from 'next/image';

const images = [
  "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
];

export default function Gallery() {
  return (
    <section className="py-24 bg-white px-4 md:px-6">
      <div className="mx-auto max-w-[1600px]">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase block mb-4">Inspiration</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-widest uppercase font-sans">Look Book</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {images.map((src, index) => (
            <div key={index} className="relative aspect-[4/5] group overflow-hidden cursor-pointer">
              <Image 
                src={src} 
                alt={`Gallery image ${index + 1}`} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="/projects" className="inline-block border border-black text-black px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-colors duration-300">
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
