/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

const images = [
  {
    url: "https://images.unsplash.com/photo-1529133039903-39bc178ab00d?auto=format&fit=crop&q=80&w=1287",
    size: "col-span-1 row-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=2670",
    size: "col-span-2 row-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&q=80&w=1287",
    size: "col-span-1 row-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=1287",
    size: "col-span-1 row-span-1",
  },
];

export default function Lookbook() {
  return (
    <section className="py-32 px-6" id="lookbook">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20" id="lookbook-header">
          <span className="text-xs uppercase tracking-[0.4em] font-bold opacity-30 mb-4 block">Visual Diary</span>
          <h2 className="text-5xl md:text-8xl font-display font-medium tracking-tighter" id="lookbook-title">
            The <span className="italic font-serif font-light text-neutral-400">Archives.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[1200px]" id="lookbook-grid">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 1 }}
              className={`${img.size} relative overflow-hidden rounded-[2rem] group`}
              id={`lookbook-item-${index}`}
            >
              <img
                src={img.url}
                alt="Lookbook"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-90 group-hover:scale-100">
                <span className="bg-white/80 backdrop-blur-md text-black px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold">
                  View Detail
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
