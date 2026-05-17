/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function About() {
  return (
    <section className="py-32 px-6 bg-[#FDFCF7]" id="about">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        <div className="flex-1 space-y-12" id="about-text-content">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.4em] font-bold opacity-30 mb-6 block">Our philosophy</span>
            <h2 className="text-6xl md:text-8xl font-display font-medium tracking-tighter leading-[0.9]" id="about-title">
              Crafted with <br />
              <span className="italic font-serif font-light text-neutral-400">Pure Intent.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-2xl font-serif italic text-neutral-600 leading-relaxed max-w-2xl"
          >
            "Fashion is a language that creates itself in design and interpreted in wearing. NEUR. seeks to remove the noise, focusing on the silhouette, the fabric, and the soul."
          </motion.p>

          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-black/5" id="about-stats">
            <div>
              <h4 className="text-4xl font-display font-medium mb-1">98%</h4>
              <p className="text-xs uppercase tracking-widest opacity-40">Sustainable Materials</p>
            </div>
            <div>
              <h4 className="text-4xl font-display font-medium mb-1">04</h4>
              <p className="text-xs uppercase tracking-widest opacity-40">Design Hubs Global</p>
            </div>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-2 gap-4 h-[600px] w-full" id="about-images">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="col-span-1 row-span-2 rounded-full overflow-hidden border border-black/5"
            id="about-img-1"
          >
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1287"
              alt="Brand aesthetic"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-2xl translate-y-12"
            id="about-img-2"
          >
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1288"
              alt="Fabric detail"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-lg -translate-y-12"
            id="about-img-3"
          >
            <img
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=2671"
              alt="Model pose"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
