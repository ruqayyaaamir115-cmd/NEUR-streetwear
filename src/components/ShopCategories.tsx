/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { CATEGORIES } from "../constants";

export default function ShopCategories() {
  return (
    <section className="py-24 bg-[#0A0A0A] text-white" id="categories">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20" id="categories-header">
          <span className="text-xs uppercase tracking-[0.4em] font-medium opacity-50 block mb-4">The Selection</span>
          <h2 className="text-5xl md:text-8xl font-display font-medium tracking-tighter" id="categories-title">
            Browse by <span className="italic font-serif font-light text-neutral-500">Tier</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="categories-grid">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="relative aspect-[4/5] overflow-hidden group cursor-pointer"
              id={`category-${cat.id}`}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500" />
              
              <div className="absolute bottom-8 left-8" id={`category-label-${cat.id}`}>
                <h3 className="text-3xl font-display font-medium tracking-tight mb-1">
                  {cat.name}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  Shop Now
                </p>
              </div>

              {/* Number decoration */}
              <div className="absolute top-8 right-8 text-4xl font-serif font-extralight italic text-white/20">
                0{index + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
