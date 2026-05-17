/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Instagram, Twitter, Youtube, ArrowRight, Instagram as Threads } from "lucide-react";
import { BRAND_NAME } from "../constants";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-32 pb-12 px-6" id="footer">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          {/* Newsletter */}
          <div id="newsletter-section">
            <h2 className="text-5xl md:text-7xl font-display font-medium tracking-tighter leading-none mb-12" id="footer-cta">
              Join the <br /> 
              <span className="italic font-serif font-light text-neutral-600 underline decoration-1 underline-offset-8">Community.</span>
            </h2>
            <p className="text-neutral-400 text-lg mb-10 max-w-md">
              Be the first to hear about new drops, editorial content, and private archive sales.
            </p>
            <div className="relative max-w-md" id="newsletter-form">
              <input 
                type="email" 
                placeholder="EMAIL@ADDRESS.COM"
                className="w-full bg-transparent border-b border-white/20 py-6 text-xs tracking-[0.2em] font-medium focus:outline-none focus:border-white transition-colors"
                id="footer-email-input"
              />
              <button 
                className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"
                id="newsletter-submit"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12" id="footer-links">
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">Shop</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:opacity-50 transition-opacity">New In</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Best Sellers</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Archives</a></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">About</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:opacity-50 transition-opacity">Story</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Ethics</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Journal</a></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">Contact</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:opacity-50 transition-opacity">Press</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Careers</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Support</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-12" id="footer-bottom">
          <div className="flex gap-8" id="social-links">
            <a href="#" className="hover:text-neutral-400 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-neutral-400 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-neutral-400 transition-colors"><Threads size={20} /></a>
            <a href="#" className="hover:text-neutral-400 transition-colors"><Youtube size={20} /></a>
          </div>

          <a href="#" className="text-4xl md:text-6xl font-display font-black tracking-tighter italic opacity-20 hover:opacity-50 transition-opacity">
            {BRAND_NAME}
          </a>

          <div className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30 flex gap-8">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <span>© 2024 NEUR.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
