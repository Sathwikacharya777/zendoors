"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { FileText, Download, ArrowUpRight, ShieldAlert } from "lucide-react";
import CTASection from "@/components/CTASection";

// Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  })
};

const guides = [
  { 
    title: "Zen Iron Pivot Door", 
    link: "https://cdn.shopify.com/s/files/1/0250/3766/8437/files/Zen-Iron_Pivot_Door_Installation_Guide.pdf?v=1715136502" 
  },
  { 
    title: "Zen Iron Hinge Door", 
    link: "https://cdn.shopify.com/s/files/1/0250/3766/8437/files/Zen-Iron_Hinge_Door_Installation_Guide.pdf?v=1715136502" 
  },
  { 
    title: "Zen Steel Pivot Doors", 
    link: "https://cdn.shopify.com/s/files/1/0250/3766/8437/files/Zen-Steel_Pivot_Doors-Installation.pdf?v=1715136502" 
  },
  { 
    title: "Zen Steel Hinge Doors", 
    link: "https://cdn.shopify.com/s/files/1/0250/3766/8437/files/Zen-Steel_Hinge_Doors-Installation.pdf?v=1715136502" 
  },
  { 
    title: "Zen Internal Cavity Sliding Door", 
    link: "https://cdn.shopify.com/s/files/1/0250/3766/8437/files/Zen-Internal_Cavity_Sliding_Door_Installation_Guide.pdf?v=1715136502" 
  },
  { 
    title: "Internal Sliding Double Doors & Fixed Windows", 
    link: "https://cdn.shopify.com/s/files/1/0250/3766/8437/files/Zen-Internal_Sliding_Double_Doors_Fixed_Windows_Installation_Guide.pdf?v=1715136502" 
  },
  { 
    title: "Zen Door Installation Guides (Combined)", 
    link: "https://cdn.shopify.com/s/files/1/0250/3766/8437/files/Zen-Doors-Installation-Guides-Combined.pdf?v=1715138077",
    featured: true 
  },
];

export default function InstallationPage() {
  return (
    <div className="bg-white min-h-screen selection:bg-black selection:text-white">
      
      {/* 1. ADVANCED HEADER (Matches About/Contact) */}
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
              Installation Guides
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-zinc-500 text-[10px] md:text-xs tracking-[0.5em] uppercase"
          >
            Technical Specifications & Excellence
          </motion.p>
        </div>
      </section>

      {/* 2. DISCLAIMER SECTION */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-zinc-50 p-8 md:p-12 border border-zinc-100 relative"
        >
          <ShieldAlert className="mx-auto mb-6 text-zinc-400" size={32} />
          <p className="text-zinc-600 leading-relaxed text-sm md:text-base">
            Below are some basic installation guides for our doors. As each opening is going to be different, we do recommend consulting a qualified installer from our 
            <Link href="/installation-guides" className="text-black font-bold underline mx-1 hover:text-zinc-600 transition-colors">Recommended Installers Page</Link> 
            or a qualified carpenter to discuss your specific installation requirements.
          </p>
        </motion.div>
      </section>

      {/* 3. GUIDES GRID */}
      <section className="pb-32 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guides.map((guide, i) => (
            <motion.a
              key={i}
              href={guide.link}
              target="_blank"
              rel="noopener noreferrer"
              custom={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`group flex items-center justify-between p-8 border transition-all duration-500 ${
                guide.featured 
                ? 'bg-zinc-900 border-zinc-900 text-white md:col-span-2' 
                : 'bg-white border-zinc-100 text-black hover:border-black'
              }`}
            >
              <div className="flex items-center gap-6">
                <div className={`p-4 rounded-full transition-colors duration-500 ${
                  guide.featured ? 'bg-white/10 text-white' : 'bg-zinc-50 text-zinc-400 group-hover:bg-black group-hover:text-white'
                }`}>
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className={`text-sm md:text-lg font-medium tracking-tight ${guide.featured ? 'text-white' : 'text-zinc-900'}`}>
                    {guide.title}
                  </h3>
                  <p className={`text-[10px] uppercase tracking-widest mt-1 ${guide.featured ? 'text-zinc-400' : 'text-zinc-400'}`}>
                    PDF Document
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="hidden md:block text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  Open Guide
                </span>
                <div className={`p-2 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                  guide.featured ? 'text-white' : 'text-zinc-300 group-hover:text-black'
                }`}>
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* 4. FOOTER NOTE */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 text-center"
        >
          <p className="text-zinc-400 text-[10px] tracking-[0.6em] uppercase">
            Precision Engineering • Verified Performance
          </p>
        </motion.div>
      </section>

      <CTASection />
    </div>
  );
}