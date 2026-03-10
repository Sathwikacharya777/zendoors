"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { 
  Truck, 
  Sparkles, 
  RefreshCcw, 
  AlertTriangle, 
  CheckCircle2, 
  Camera,
  ExternalLink
} from "lucide-react";
import CTASection from "@/components/CTASection";

// Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  })
};

export default function ProductCarePage() {
  return (
    <div className="bg-white min-h-screen selection:bg-black selection:text-white">
      
      {/* 1. ADVANCED HEADER */}
      <section className="relative h-[50vh] flex items-center justify-center bg-[#f4f2ef] overflow-hidden px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.04, scale: 1 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        >
          <span className="text-[25vw] font-black text-black tracking-tighter uppercase">ZEN</span>
        </motion.div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="overflow-hidden mb-4">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-7xl font-black tracking-tighter uppercase text-black"
            >
              Product Care
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-zinc-500 text-[10px] md:text-xs tracking-[0.5em] uppercase"
          >
            Preserving Architectural Excellence
          </motion.p>
        </div>
      </section>

      {/* 2. PHASE 1: DELIVERY & UNPACKING */}
      {/* 2. PHASE 1: DELIVERY & UNPACKING */}
      <section className="py-24 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4 text-zinc-400">
              <Truck size={24} />
              <span className="text-xs font-bold tracking-[0.3em] uppercase">Phase 01</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-black">Once Delivered to Site</h2>
            <div className="space-y-6 text-zinc-600 leading-relaxed text-lg"> {/* Increased to text-lg */}
              <p>
                Once your order is delivered to a flat safe location at the front of your site, we recommend <span className="text-black font-bold">unpacking the doors and windows from the crates as soon as possible.</span>
              </p>
              <div className="bg-zinc-50 p-8 border-l-4 border-black italic font-serif text-2xl"> {/* Increased to text-2xl */}
                "Extended storage in the wooden crate with foam, plastic, and adhesive on the glass is not recommended and may result in damage and void warranties."
              </div>
              <p className="text-base"> {/* Increased to text-base */}
                The crates must be fully covered and kept dry to maintain warranty eligibility. Upon unpacking, we strongly advise physically inspecting the products while still in their original packaging.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-zinc-900 p-10 md:p-16 text-white rounded-sm shadow-2xl space-y-8"
          >
            <Camera className="text-zinc-500" size={40} />
            <h3 className="text-3xl font-light">Critical Inspection</h3> {/* Increased to text-3xl */}
            <p className="text-zinc-300 text-base leading-relaxed"> {/* Increased to text-base */}
              Any defects or damages must be documented through <span className="text-white font-bold underline underline-offset-4">photographs taken at this time.</span> 
              Claims for defects or damages based on photos taken after installation will not be accepted, as acceptance of the products implies acknowledgment of their condition.
            </p>
            <ul className="space-y-4 pt-4">
              <li className="flex items-start gap-3 text-xs md:text-sm uppercase tracking-widest text-zinc-300">
                <CheckCircle2 size={18} className="text-emerald-500 shrink-0" /> Photo in original crate
              </li>
              <li className="flex items-start gap-3 text-xs md:text-sm uppercase tracking-widest text-zinc-300">
                <CheckCircle2 size={18} className="text-emerald-500 shrink-0" /> Photo of defect/damage
              </li>
              <li className="flex items-start gap-3 text-xs md:text-sm uppercase tracking-widest text-zinc-300">
                <CheckCircle2 size={18} className="text-emerald-500 shrink-0" /> Inspect before install
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 3. PHASE 2: CLEANING */}
      <section className="bg-zinc-50 py-32 px-6 md:px-20 border-y border-zinc-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center mb-20 space-y-4">
            <Sparkles size={32} className="text-zinc-300" />
            <h2 className="text-4xl md:text-5xl font-light text-black">Cleaning After Installation</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div custom={1} variants={fadeInUp} initial="hidden" whileInView="visible" className="bg-white p-12 shadow-sm border border-zinc-100">
              <h4 className="text-xs uppercase tracking-widest text-zinc-400 mb-6">Glass Surfaces</h4>
              <p className="text-zinc-600 text-lg leading-relaxed mb-6"> {/* Increased to text-lg */}
                Once the protective film is removed it may leave marks on the glass. You can use <span className="text-black font-bold">pure alcohol and a microfibre cloth</span> to remove adhesive stains and silicone marks from glazing.
              </p>
            </motion.div>

            <motion.div custom={2} variants={fadeInUp} initial="hidden" whileInView="visible" className="bg-white p-12 shadow-sm border border-zinc-100">
              <h4 className="text-xs uppercase tracking-widest text-zinc-400 mb-6">Frame Finishes</h4>
              <p className="text-zinc-600 text-lg leading-relaxed mb-6"> {/* Increased to text-lg */}
                We recommend using a car detailing spray with microfibre cloth on the steel and iron paint finishes.
              </p>
              <a 
                href="https://www.bowdensown.com.au/products/exterior/clean-detail" 
                target="_blank" 
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:gap-4 transition-all"
              >
                Recommended: Bowdens Own Clean Detail <ExternalLink size={14} />
              </a>
            </motion.div>
          </div>

          {/* CRITICAL WARNING BOX */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-12 bg-red-50 border border-red-100 p-10 md:p-16"
          >
            <div className="flex items-center gap-3 text-red-600 mb-8">
              <AlertTriangle size={24} />
              <span className="text-sm font-bold tracking-[0.3em] uppercase">Important: Avoid Permanent Damage</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <p className="text-red-900/80 text-base md:text-lg leading-relaxed"> {/* Increased to text-lg */}
                <span className="font-bold text-red-700 uppercase">Do Not</span> under any circumstances place adhesive masking tapes directly onto the paint finish. Chemicals in adhesives can react with the paint, etching into the finish and leaving <span className="font-bold">permanent marks.</span>
              </p>
              <p className="text-red-900/80 text-base md:text-lg leading-relaxed"> {/* Increased to text-lg */}
                Abrasive materials (plywood/hard plastics) should be avoided when protecting surfaces. Friction can scratch the paint and glass surfaces. <span className="font-bold underline">Warranties will be voided if these instructions are not followed.</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. PHASE 3: ONGOING MAINTENANCE */}
      <section className="py-32 px-6 md:px-20 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="space-y-12"
        >
          <RefreshCcw size={48} className="mx-auto text-zinc-200" />
          <h2 className="text-5xl font-light tracking-tighter">Ongoing Maintenance</h2>
          <p className="text-zinc-600 font-serif italic text-2xl md:text-3xl leading-relaxed"> {/* Increased to text-3xl */}
            "Your doors and windows will not need any ongoing maintenance aside from cleaning the glass, dusting, and wiping down the frames with detailing spray."
          </p>
          <div className="pt-12 flex flex-wrap justify-center gap-10 text-xs md:text-sm uppercase tracking-[0.5em] text-zinc-400 font-medium">
            <span>Glass Spray</span>
            <span className="text-zinc-200">|</span>
            <span>Dusting</span>
            <span className="text-zinc-200">|</span>
            <span>Microfibre</span>
            <span className="text-zinc-200">|</span>
            <span>Cobwebs</span>
          </div>
        </motion.div>
      </section>

      <CTASection />
    </div>
  );
}