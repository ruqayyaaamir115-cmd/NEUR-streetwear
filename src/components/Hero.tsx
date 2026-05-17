/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { BRAND_TAGLINE } from "../constants";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#E5E4E0]" id="hero">
      {/* Background Image / Texture */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=2640" 
          alt="Hero Fashion"
          className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000 scale-105"
          referrerPolicy="no-referrer"
          id="hero-image"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDFCF7]/20 via-transparent to-[#FDFCF7]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto" id="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-medium opacity-60 block mb-6 px-4 py-1 border border-black/10 rounded-full w-fit mx-auto backdrop-blur-sm">
            Spring Summer '24 Collection
          </span>
          <h1 className="text-7xl md:text-9xl font-display font-medium tracking-tighter leading-[0.85] mb-8" id="hero-title">
            THE ART OF <br /> 
            <span className="italic font-serif font-light opacity-80">LESS IS MORE</span>
          </h1>
          <p className="text-lg md:text-xl font-light tracking-tight max-w-lg mx-auto mb-10 opacity-70" id="hero-tagline">
            {BRAND_TAGLINE} Crafted for those who find power in precision and beauty in simplicity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center" id="hero-actions">
            <button className="px-10 py-5 bg-black text-white rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-neutral-800 transition-colors flex items-center gap-3 group" id="shop-now-btn">
              Explore Collection
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-5 bg-white/30 backdrop-blur-md border border-white/20 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-white/40 transition-colors" id="learn-more-btn">
              Our Vision
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Info */}
      <div className="absolute bottom-10 left-10 hidden lg:block" id="hero-footer-left">
        <div className="flex flex-col gap-1 text-[10px] uppercase tracking-widest font-bold opacity-40">
          <span>Est. 2024</span>
          <span>Tokyo & London</span>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 hidden lg:block" id="hero-footer-right">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-[10px] font-bold">
            01
          </div>
          <p className="max-w-[150px] text-[10px] uppercase tracking-wider leading-relaxed opacity-60">
            Selected materials sourced globally for longevity and comfort.
          </p>
        </div>
      </div>
    </section>
  );
}
