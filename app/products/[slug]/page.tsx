"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import productsData from '@/data/products.json';
import CTASection from '@/components/CTASection';

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = productsData.find(p => p.slug === params.slug) || productsData[0];
  
  // Generating dummy gallery images based on the main image for the design mockup
  const galleryImages = [
    product.image,
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
    product.image
  ];

  const [activeImage, setActiveImage] = useState(galleryImages[0]);

  return (
    <div className="pt-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 py-12 max-w-[1600px]">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Gallery Thumbnails */}
          <div className="hidden lg:flex flex-col gap-4 w-24 flex-shrink-0 sticky top-32 max-h-[calc(100vh-160px)] overflow-y-auto custom-scrollbar pr-2">
            <button className="text-gray-400 hover:text-black mx-auto mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
              </svg>
            </button>
            {galleryImages.map((img, idx) => (
              <button 
                key={idx} 
                className={`relative w-full aspect-[3/4] border-2 transition-colors ${activeImage === img ? 'border-black' : 'border-transparent hover:border-gray-300'}`}
                onClick={() => setActiveImage(img)}
              >
                <Image src={img} alt={`Gallery ${idx}`} fill className="object-cover" />
              </button>
            ))}
            <button className="text-gray-400 hover:text-black mx-auto mt-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </div>

          {/* Center Column: Main Image */}
          <div className="w-full lg:w-[45%] xl:w-[50%] relative">
             <div className="aspect-[4/5] relative bg-neutral-100">
               <Image 
                 src={activeImage} 
                 alt={product.title} 
                 fill 
                 className="object-cover"
                 priority
               />
             </div>
             <button className="text-[10px] font-bold tracking-widest text-[#B5A574] uppercase mt-6 mx-auto block hover:text-black transition-colors border-b border-[#B5A574] hover:border-black pb-1">
               Enlarge All Media
             </button>
          </div>

          {/* Right Column: Product Details */}
          <div className="w-full lg:w-[40%] xl:w-[35%] flex flex-col pt-4">
            <h1 className="text-2xl md:text-3xl font-semibold tracking-wide font-sans mb-8">
              {product.title} - {product.category}
            </h1>

            <Link href="/contact" className="w-full bg-black text-white text-center py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-neutral-800 transition-colors mb-8 block rounded-full">
              Contact Us
            </Link>

            <div className="prose prose-sm max-w-none">
              <ul className="list-disc pl-5 mb-8 space-y-2 text-sm text-neutral-800 leading-relaxed">
                <li>ALL ZEN ENTRY DOOR DESIGNS ARE AVAILABLE ON HINGE OR PIVOT DOORS</li>
                <li>INCLUDES IRON DOOR JAMB, IRON DOOR PANEL, HANDLES, PIVOT HARDWARE, DEADBOLT LOCK & WEATHER SEALS</li>
                <li>CAD SHOP DRAWING DESIGN INCLUDED ONCE YOU ORDER</li>
                <li>ALL DOORS ARE CUSTOM MADE NO STANDARD SIZES – CONTACT US FOR A QUOTE.</li>
              </ul>

              <h3 className="font-bold text-sm tracking-widest uppercase mb-4 text-black">Features & Benefits</h3>
              <ul className="list-disc pl-5 mb-8 space-y-2 text-sm text-neutral-800 leading-relaxed">
                <li>Unique Modern Architectural Design, Unlike Anything Else on the Market</li>
                <li>Hand Made Construction for a Quality High End Finish</li>
                <li>Built from Iron, Sandblasted, Galvanised, Zinc Primed and Finished with Weatherproof Zinc Paint, Which is Corrosion and Rust Resistant</li>
                <li>Fluorocarbon Coating, a superior finish to Powder coating</li>
                <li>Iron Door Jamb Included for Extra Strength and Longevity</li>
                <li>Designed to Impress, Built to Last and Keep Your family Safe and Secure</li>
                <li>Orders Made from June 2023 - *5 Year Warranty - Must comply with our installation requirements.</li>
              </ul>

              <h3 className="font-bold text-sm tracking-widest uppercase mb-4 text-black">Specifications</h3>
              <ul className="list-disc pl-5 mb-8 space-y-2 text-sm text-neutral-800 leading-relaxed">
                <li>Zen {product.title} & Fixed Window/s - Galvanised</li>
                <li>Door Design: Batten variants</li>
                <li>Location: Exterior</li>
                <li>Colour Finish: TBC by client</li>
                <li>Glass Type: Clear/Reeded/Frosted and more</li>
                <li>Glass Thickness: 5mm + 12a Argon + 5mm double glazed toughened safety glass</li>
                <li>Pivot installation: Concealed within door panel and Head/Floor/Sill Mounted Silver Plate/Pin</li>
                <li>Door Jamb: 50mm x 150mm as standard</li>
                <li>Door Panel Thickness: 50m</li>
              </ul>
            </div>
          </div>
          
        </div>
      </div>

      <CTASection />
      
      {/* Basic styles for custom scrollbar hidden in general view but applied locally for UI neatness */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e5e5e5; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #B5A574; }
      `}} />
    </div>
  );
}
