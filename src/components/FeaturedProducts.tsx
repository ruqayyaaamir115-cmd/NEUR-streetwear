/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { PRODUCTS } from "../constants";
import { ShoppingBag, ArrowUpRight } from "lucide-react";

export default function FeaturedProducts() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" id="shop">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div id="featured-header-text">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold opacity-40 mb-4 block">Selected Works</span>
          <h2 className="text-5xl md:text-7xl font-display font-medium tracking-tighter" id="featured-title">
            Featured <br /> <span className="italic font-serif font-light text-neutral-400">Items</span>
          </h2>
        </div>
        <a href="#" className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold border-b border-black pb-2 hover:opacity-50 transition-opacity" id="view-all-products">
          Shop All Collection
          <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16" id="products-grid">
        {PRODUCTS.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            className="group cursor-pointer"
            id={`product-${product.id}`}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100 mb-6 rounded-2xl group-hover:rounded-3xl transition-all duration-500">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay elements */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="px-3 py-1 bg-white text-[10px] uppercase font-bold tracking-widest rounded-full shadow-sm">
                    New Arrival
                  </span>
                )}
              </div>

              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-6 right-6 w-14 h-14 bg-black text-white rounded-full flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                id={`add-to-cart-${product.id}`}
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
              </motion.button>
            </div>

            <div className="flex justify-between items-start" id={`product-info-${product.id}`}>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-30 mb-1">{product.category}</p>
                <h3 className="text-xl font-display font-medium tracking-tight mb-1 group-hover:underline underline-offset-4 decoration-1">
                  {product.name}
                </h3>
              </div>
              <p className="text-lg font-light">${product.price}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
