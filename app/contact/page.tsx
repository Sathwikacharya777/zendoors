"use client";

import { motion, Variants } from "framer-motion";
import ContactForm from '@/components/ContactForm';
import Image from "next/image";
import { Phone, Mail, MapPin, Calendar } from "lucide-react";

// Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  })
};

const imageReveal: Variants = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  visible: { 
    clipPath: "inset(0% 0% 0% 0%)", 
    transition: { duration: 1.4, ease: [0.19, 1, 0.22, 1] } 
  }
};

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen selection:bg-black selection:text-white">
      
      {/* 1. ADVANCED HEADER */}
      <section className="relative h-[50vh] flex items-center justify-center bg-[#f4f2ef] overflow-hidden px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.04, scale: 1 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        >
          <span className="text-[30vw] font-black text-black tracking-tighter uppercase">ZEN</span>
        </motion.div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="overflow-hidden mb-4">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-8xl font-black tracking-tighter uppercase text-black"
            >
              Contact Us
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-zinc-500 text-[10px] md:text-xs tracking-[0.5em] uppercase text-center"
          >
            Crafting the threshold of your sanctuary
          </motion.p>
        </div>
      </section>

      {/* 2. INTRO SECTION: SHOPIFY IMAGE + PRIMARY CONTACT */}
      <section className="py-24 px-6 md:px-20 max-w-7xl mx-auto">
  <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-24">
    {/* Left Side: Natural Image (No Cropping) */}
    <motion.div 
      variants={imageReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="w-full md:w-1/2 shadow-2xl border border-zinc-100"
    >
      {/* 
          Using standard img tag here to easily maintain natural aspect ratio 
          without the 'fill' container cropping logic.
      */}
      <img
        src="https://cdn.shopify.com/s/files/1/0250/3766/8437/files/ZEN-ESSENDON-007_d61fd973-bad8-464f-a014-c20a9617e9cd.jpg?v=1678617476"
        alt="Zen Doors Architecture"
        className="w-full h-auto block object-contain"
      />
    </motion.div>

    {/* Right Side: Text Content (Vertically Aligned to Image) */}
    <motion.div 
      custom={1} 
      variants={fadeInUp} 
      initial="hidden" 
      whileInView="visible" 
      viewport={{ once: true }}
      className="w-full md:w-1/2 space-y-6 flex flex-col justify-center"
    >
      <h2 className="text-3xl font-serif italic text-black">- Zen Doors & Windows</h2>
      
      <div className="space-y-4 text-xl font-light tracking-tight text-black">
        <p className="hover:text-zinc-500 transition-colors">03 7068 7667</p>
        <p className="hover:text-zinc-500 transition-colors">admin@zenbg.com.au</p>
      </div>
      
      <div className="pt-6 space-y-4 text-zinc-600 leading-relaxed text-sm">
        <h3 className="text-black font-bold tracking-widest uppercase text-xs border-b border-zinc-100 pb-2 w-fit">
          PLEASE NOTE – CURRENT DELIVERY LEAD TIMES:
        </h3>
        <p>
          Our lead times reflect our commitment to quality. We dedicate extra time to rigorous testing and quality control, our steel hinge doors and windows are tested and certified to Australian Standard <span className="text-black font-bold">AS2047-2014</span>.
        </p>
        <div className="italic border-l-2 border-zinc-900 pl-6 py-2 bg-zinc-50">
          Please send us an email with your plans, door and window schedules/elevations or your specific door/window designs and sizes for an obligation free quote.
        </div>
      </div>
    </motion.div>
  </div>
</section>

      {/* 3. LEAD TIMES SECTION */}
      <section className="bg-zinc-900 text-white py-24 px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              title: "Steel Doors (Small)", 
              scope: "Less than 50sqm", 
              time: "5–6 Months", 
              desc: "Approximately 5–6 months from shop drawing approval to site delivery. Extension applies to orders signed between Oct 1st and Feb 28th." 
            },
            { 
              title: "Steel Doors (Large)", 
              scope: "More than 50sqm", 
              time: "4–5 Months", 
              desc: "Approximately 4–5 months from shop drawing approval to site delivery. Extension applies to orders signed between Oct 1st and Feb 28th." 
            },
            { 
              title: "Iron Entry Doors", 
              scope: "All Orders", 
              time: "5–6 Months", 
              desc: "Approximately 5–6 months from shop drawing approval to site delivery. Extension applies to orders signed between Oct 1st and Feb 28th." 
            },
          ].map((card, i) => (
            <motion.div 
              key={i} custom={i} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="bg-zinc-800/50 p-10 border border-zinc-800 hover:border-zinc-500 transition-colors group"
            >
              <h4 className="text-zinc-400 text-[10px] uppercase tracking-widest mb-4">{card.scope}</h4>
              <h3 className="text-xl mb-6">{card.title}</h3>
              <div className="text-3xl font-serif italic mb-6 text-white group-hover:translate-x-2 transition-transform">{card.time}</div>
              <p className="text-zinc-500 text-xs leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. BRANCH LOCATIONS: INTERACTIVE MAPS (FIXED) */}
      <section className="py-32 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* Melbourne Branch */}
          <motion.div custom={1} variants={fadeInUp} initial="hidden" whileInView="visible" className="space-y-8">
            <div className="relative group">
              <div className="absolute -top-4 -left-4 bg-[#f4f2ef] w-24 h-24 -z-10 transition-all group-hover:scale-110" />
              <div className="h-[450px] w-full shadow-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border border-zinc-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d25473.9225044796!2d144.993499!3d-37.827214!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad647141abd1d3f%3A0xf26e70e216269c00!2sZen%20Doors%20%26%20Windows!5e1!3m2!1sen!2sus!4v1772965918803!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-black uppercase tracking-tighter">Melbourne</h3>
              <div className="space-y-2 text-zinc-600">
                <p className="flex items-center gap-3 font-bold text-black"><Phone size={14}/> 03 7068 7667</p>
                <p className="flex items-center gap-3"><MapPin size={14}/> 9 Gwynne St, Cremorne, Victoria 3121</p>
                <p className="flex items-center gap-3 text-black font-bold uppercase text-[10px] tracking-widest bg-zinc-100 p-2 w-fit">
                  <Calendar size={14}/> Strictly by confirmed appointment.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Sydney Branch */}
          <motion.div custom={2} variants={fadeInUp} initial="hidden" whileInView="visible" className="space-y-8">
            <div className="relative group">
              <div className="absolute -top-4 -right-4 bg-[#f4f2ef] w-24 h-24 -z-10 transition-all group-hover:scale-110" />
              <div className="h-[450px] w-full shadow-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border border-zinc-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6690.749223098641!2d151.198901!3d-33.918328!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12b19f5b7cd9a9%3A0xbcf8072cbf2abdfb!2sZen%20Doors%20%26%20Windows%20Sydney!5e1!3m2!1sen!2sus!4v1772965852481!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-black uppercase tracking-tighter">Sydney</h3>
              <div className="space-y-2 text-zinc-600">
                <p className="flex items-center gap-3 font-bold text-black"><Phone size={14}/> 02 8551 2511</p>
                <p className="flex items-center gap-3"><MapPin size={14}/> 2/620 Botany Rd, Alexandria, New South Wales 2015</p>
                <p className="flex items-center gap-3 text-black font-bold uppercase text-[10px] tracking-widest bg-zinc-100 p-2 w-fit">
                  <Calendar size={14}/> Strictly by confirmed appointment.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. FINAL FORM */}
      <section className="bg-zinc-50 py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-center mb-16 space-y-6">
            <h2 className="text-xs font-bold tracking-[0.5em] text-zinc-400 uppercase">Inquiry</h2>
            <p className="text-xl md:text-2xl font-light text-black max-w-3xl mx-auto uppercase tracking-tighter">
              CONTACT US FOR A FREE QUOTE OR TO SCHEDULE AN APPOINTMENT IN ONE OF OUR SHOWROOMS IN MELBOURNE OR SYDNEY.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} className="bg-white p-8 md:p-16 shadow-2xl border border-zinc-100">
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </div>
  );
}