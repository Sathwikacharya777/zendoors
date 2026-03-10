import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-20 pb-10 mt-auto">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase mb-8 text-black">FOOTER LINKS</h3>
            <ul className="space-y-4">
              <li><Link href="/products" className="text-gray-600 hover:text-black transition-colors text-sm">Available Doors in Stock</Link></li>
              <li><Link href="/contact" className="text-gray-600 hover:text-black transition-colors text-sm">Contact us</Link></li>
              <li><Link href="/services" className="text-gray-600 hover:text-black transition-colors text-sm">Our Process</Link></li>
              <li><Link href="/projects" className="text-gray-600 hover:text-black transition-colors text-sm">Projects</Link></li>
              <li><Link href="#" className="text-gray-600 hover:text-black transition-colors text-sm">FAQ</Link></li>
              <li><Link href="#" className="text-gray-600 hover:text-black transition-colors text-sm">Colour Finishes</Link></li>
              <li><Link href="#" className="text-gray-600 hover:text-black transition-colors text-sm">Product Care</Link></li>
              <li><Link href="#" className="text-gray-600 hover:text-black transition-colors text-sm">Installation Guides</Link></li>
              <li><Link href="/products" className="text-gray-600 hover:text-black transition-colors text-sm">All Doors</Link></li>
              <li><Link href="#" className="text-gray-600 hover:text-black transition-colors text-sm">Shipping</Link></li>
              <li><Link href="#" className="text-gray-600 hover:text-black transition-colors text-sm">Warranty</Link></li>
              <li><Link href="#" className="text-gray-600 hover:text-black transition-colors text-sm">Refund Policy</Link></li>
              <li><Link href="#" className="text-gray-600 hover:text-black transition-colors text-sm">Terms & Conditions</Link></li>
              <li><Link href="#" className="text-gray-600 hover:text-black transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link href="/" className="text-gray-600 hover:text-black transition-colors text-sm">Home</Link></li>
            </ul>
          </div>
          <div className="flex flex-col items-start md:items-end md:pr-40">
            <ul className="space-y-6 text-left md:text-right w-full md:w-auto">
               <li><Link href="/contact" className="text-gray-600 hover:text-black transition-colors text-sm underline underline-offset-4 decoration-gray-300">Contact us</Link></li>
               <li><a href="mailto:admin@zenbg.com.au" className="text-gray-600 hover:text-black transition-colors text-sm underline underline-offset-4 decoration-gray-300">Email</a></li>
               <li><a href="tel:0370687667" className="text-gray-600 hover:text-black transition-colors text-sm underline underline-offset-4 decoration-gray-300">03 7068 7667</a></li>
               <li><Link href="https://zenfireplaces.com.au" target="_blank" className="text-gray-600 hover:text-black transition-colors text-sm underline underline-offset-4 decoration-gray-300">Zen Fireplaces</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 py-8 flex justify-center">
            <div className="flex space-x-6">
               <a href="#" className="text-black hover:opacity-70 transition-opacity"><Facebook className="w-5 h-5" /></a>
               <a href="https://www.instagram.com/zendoorswindows/" className="text-black hover:opacity-70 transition-opacity"><Instagram className="w-5 h-5" /></a>
            </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-black">
          <p>&copy; {new Date().getFullYear()} Zen Doors & Windows</p>
          <div className="flex space-x-2 mt-4 md:mt-0 opacity-80">
             {/* Payment Icons place holders */}
             <div className="h-6 w-9 bg-[#0070ba] rounded-sm flex items-center justify-center text-white text-[8px] font-bold">AMEX</div>
             <div className="h-6 w-9 bg-black rounded-sm flex items-center justify-center text-white text-[8px] font-bold">Pay</div>
             <div className="h-6 w-9 bg-white border border-gray-300 rounded-sm flex items-center justify-center text-gray-700 text-[8px] font-bold">G Pay</div>
             <div className="h-6 w-9 bg-[#eb001b] rounded-sm flex items-center justify-center text-white text-[8px] font-bold relative overflow-hidden"><div className="absolute w-5 h-5 rounded-full bg-[#f79e1b] -right-1"></div></div>
             <div className="h-6 w-9 bg-[#5a31f4] rounded-sm flex items-center justify-center text-white text-[8px] font-bold">shop</div>
             <div className="h-6 w-9 bg-[#00a1e0] rounded-sm flex items-center justify-center text-white text-[8px] font-bold">UnionPay</div>
             <div className="h-6 w-9 bg-[#1a1f71] rounded-sm flex items-center justify-center text-white text-[8px] font-bold italic">VISA</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
