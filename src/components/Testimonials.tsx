/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { REVIEWS } from "../constants";

export default function Testimonials() {
  return (
    <section className="py-32 bg-[#F3F2EE]" id="reviews">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-20 gap-8">
          <div className="text-center md:text-left" id="reviews-header">
            <span className="text-xs uppercase tracking-[0.3em] font-bold opacity-30 mb-4 block">The Community</span>
            <h2 className="text-5xl md:text-7xl font-display font-medium tracking-tighter" id="reviews-title">
              What they <span className="italic font-serif font-light text-neutral-400">say.</span>
            </h2>
          </div>
          <div className="flex items-center gap-2" id="avg-rating">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <span className="text-sm font-bold tracking-tighter">4.9 / 5.0 (2.4k reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="reviews-grid">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="bg-white p-12 rounded-[2.5rem] shadow-[0_4px_30px_rgba(0,0,0,0.02)] relative overflow-hidden group"
              id={`review-${review.id}`}
            >
              <Quote size={40} className="absolute -top-4 -right-4 text-black/5 group-hover:text-black/10 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={12} fill="currentColor" className="text-black" />
                ))}
              </div>

              <p className="text-xl font-serif italic text-neutral-700 leading-relaxed mb-8">
                "{review.text}"
              </p>

              <div className="flex justify-between items-end border-t border-black/5 pt-6" id={`reviewer-info-${review.id}`}>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest">{review.author}</h4>
                  <p className="text-[10px] opacity-40 uppercase tracking-widest mt-1">Verified Purchase</p>
                </div>
                <span className="text-[10px] opacity-40 tracking-widest font-bold">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
