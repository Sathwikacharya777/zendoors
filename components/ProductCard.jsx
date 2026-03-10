import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductCard({ title, category, image, price, slug }) {
  return (
    <div className="group bg-white flex flex-col items-center justify-between text-center overflow-hidden h-full border border-neutral-200 hover:border-neutral-400 transition-colors duration-300">
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-100">
        <Image 
          src={image} 
          alt={title} 
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
      </div>
      
      <div className="p-8 w-full flex-grow flex flex-col justify-between">
        <div>
          <span className="text-neutral-500 text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
            {category}
          </span>
          <h3 className="text-lg font-bold tracking-widest uppercase text-neutral-900 mb-4 font-sans leading-relaxed">
            {title}
          </h3>
        </div>
        
        <div className="mt-4 pt-6 flex flex-col items-center">
          <span className="text-neutral-900 font-semibold mb-6 text-sm tracking-widest">{price}</span>
          <Link 
            href={`/products/${slug}`}
            className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-white bg-black px-8 py-3 hover:bg-neutral-800 transition-colors"
          >
            Choose Product
          </Link>
        </div>
      </div>
    </div>
  );
}
