"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import CTASection from "@/components/CTASection";

// Animation Variants for a premium feel
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  }
};

const imageReveal: Variants = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  visible: { 
    clipPath: "inset(0% 0% 0% 0%)", 
    transition: { duration: 1.2, ease: [0.77, 0, 0.175, 1] } 
  }
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen selection:bg-black selection:text-white">
      
      {/* 1. YOUR ORIGINAL HEADER STYLE */}
      <section className="relative h-[70vh] flex items-center justify-center bg-[#f4f2ef] overflow-hidden px-6">
  
  {/* 1. BACKGROUND WATERMARK ("ZEN") */}
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 0.04, scale: 1 }} // Very subtle 4% opacity
    transition={{ duration: 2, ease: "easeOut" }}
    className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
  >
    <span className="text-[30vw] font-black text-black tracking-tighter">
      ZEN
    </span>
  </motion.div>

  {/* 2. MESH BLUR (Adds high-end lighting texture) */}
  <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none">
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[120px]" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-white rounded-full blur-[100px]" />
  </div>

  {/* 3. MAIN CONTENT */}
  <div className="relative z-10 flex flex-col items-center">
    
    {/* Staggered Heading Reveal */}
    <div className="overflow-hidden mb-8">
      <motion.h1
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="text-6xl md:text-9xl font-black tracking-tighter uppercase text-black flex gap-6"
      >
        {["About", "Us"].map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 + i * 0.2, duration: 1 }}
          >
            {word}
          </motion.span>
        ))}
      </motion.h1>
    </div>

    {/* Subtext with wide tracking */}
    <div className="overflow-hidden max-w-2xl px-4">
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="text-zinc-500 text-[10px] md:text-xs leading-relaxed tracking-[0.6em] uppercase text-center font-medium"
      >
        Zen Doors & Windows 
        <span className="mx-5 hidden md:inline-block text-zinc-300">|</span> 
        <br className="md:hidden" />
        Mastering the art of steel and glass
      </motion.p>
    </div>
  </div>
</section>

      {/* 2. FOUNDER SECTION: IMAGE & TEXT SIDE-BY-SIDE */}
      <section className="py-32 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          
          {/* Left Side: Owner Image */}
          <motion.div 
            variants={imageReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full md:w-1/2 relative aspect-[3/4] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
          >
            <Image
              src="https://cdn.shopify.com/s/files/1/0250/3766/8437/files/John-Terziovski-004.jpg?v=1678613703"
              alt="John Terziovski"
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          {/* Right Side: Different Font Style & Vertically Centered */}
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full md:w-1/2 flex flex-col justify-center" // This centers text vertically
          >
            <h2 className="text-xs uppercase tracking-[0.4em] text-zinc-400 mb-8 block">The Founder</h2>
            
            {/* Using font-serif and italic for a 'different' high-end look */}
            <div className="space-y-8 font-serif italic text-zinc-800 text-lg md:text-xl leading-relaxed tracking-wide">
              <p>
                "Zen Doors & Windows is part of Zen Building Group Pty Ltd, founded by Melbourne based designer and entrepreneur <span className="text-black font-bold not-italic font-sans text-base tracking-widest uppercase">John Terziovski</span>, which also includes Zen Fireplaces."
              </p>
              <p className="text-zinc-600 font-light">
                John had the vision of creating the most exciting, unique and memorable architectural steel doors, windows and iron entry doors in the world. 
              </p>
              <p className="text-zinc-600 font-light">
                His vision is centred on producing high end luxury doors and windows that become true <span className="text-black underline decoration-zinc-300 underline-offset-8">statement pieces</span>.
              </p>
              <div className="pt-6">
                 <span className="h-[1px] w-20 bg-zinc-300 block"></span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. TRANSITION HEADING: THE ART OF THE ENTRANCE */}
      <section className="py-20 bg-zinc-50 border-y border-zinc-100 flex flex-col items-center justify-center">
        <motion.h2 
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.4em" }}
          className="text-4xl md:text-7xl font-light tracking-tighter text-center uppercase text-zinc-900"
        >
          The Art of <br />
          <span className="italic font-serif normal-case">The Entrance.</span>
        </motion.h2>
      </section>

      {/* 4. CONTENT GRID: BREAKING UP THE REMAINING TEXT */}
      <section className="py-24 px-6 md:px-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-zinc-600">
          
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="mb-6">
              With an appreciation for good design and quality, Zen aims to provide a high-end competitive offering to the marketplace, which meets all expectations of the discerning architect, interior designer, builder or home owner.
            </p>
            <p className="text-xl font-light text-black italic border-l-4 border-black pl-6 my-10">
              "We believe everyone should be able to experience the feel of custom made steel doors and windows and we want to bring our beautiful creations to the world."
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6">
            <p>
              Don’t limit yourself to ordinary doors and windows, allow us to help you visualise and custom design stunning steel doors and windows that will forever inspire you.
            </p>
            <p>
              Through combining modern trends in design and architecture with our own creativity, Zen Doors & Windows provides you with sophisticated doors and windows with quality construction and ultimate functionality.
            </p>
          </motion.div>
        </div>

        {/* 5. CONTACT / CALL TO ACTION TEXT */}
        <motion.div 
          variants={fadeInUp} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          className="mt-20 pt-12 border-t border-zinc-100 text-center space-y-6"
        >
          <p className="max-w-2xl mx-auto">
            If you're interested in a fast quote for an iron hinge or pivot door or steel frame glass hinge, pivot, barn, sliding or bifold doors or steel windows please visit our 
            <Link href="/contact" className="font-bold underline ml-1">contact us</Link> page.
          </p>
          <p className="text-sm uppercase tracking-widest text-zinc-400">
            We pride ourselves on our customer service and are here to help.
          </p>
          <Link 
            href="/contact" 
            className="inline-block bg-black text-white px-10 py-4 uppercase tracking-widest text-xs hover:bg-zinc-800 transition-all"
          >
            Get In Touch Today
          </Link>
        </motion.div>
      </section>

      {/* <CTASection /> */}
    </div>
  );
}