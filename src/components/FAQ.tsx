/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { FAQS } from "../constants";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20" id="faq-header">
          <span className="text-xs uppercase tracking-[0.4em] font-bold opacity-30 mb-4 block">Help Center</span>
          <h2 className="text-5xl md:text-7xl font-display font-medium tracking-tighter" id="faq-title">
            Your <span className="italic font-serif font-light text-neutral-400">Questions.</span>
          </h2>
        </div>

        <div className="space-y-4" id="faq-list">
          {FAQS.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-black/5 rounded-3xl transition-all duration-300 ${
                openIndex === index ? "bg-[#FDFCF7] border-black/10" : ""
              }`}
              id={`faq-item-${index}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center p-8 text-left group"
                id={`faq-btn-${index}`}
              >
                <h3 className="text-xl font-display font-medium tracking-tight">
                  {faq.question}
                </h3>
                <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                  {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>

              <motion.div
                initial={false}
                animate={{ height: openIndex === index ? "auto" : 0, opacity: openIndex === index ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-8 text-lg font-light text-neutral-500 leading-relaxed max-w-2xl">
                  {faq.answer}
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Size Guide Section */}
        <div className="mt-20 p-12 bg-black text-white rounded-[3rem] text-center" id="size-guide">
          <h3 className="text-3xl font-display mb-4">Unsure about sizing?</h3>
          <p className="text-neutral-400 mb-8 max-w-lg mx-auto">
            Our models range from 175cm to 190cm. View our precise measurements to ensure the perfect oversized fit.
          </p>
          <button className="px-10 py-5 border border-white/20 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all">
            Open Size Guide
          </button>
        </div>
      </div>
    </section>
  );
}
