/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { BRAND_NAME } from "../constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(253, 252, 247, 0)", "rgba(253, 252, 247, 0.8)"]
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Shop", href: "#shop" },
    { name: "Lookbook", href: "#lookbook" },
    { name: "About", href: "#about" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <motion.nav
      style={{ backgroundColor }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md ${
        scrolled ? "py-4 border-b border-black/5" : "py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center" id="navbar-container">
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2" 
          onClick={() => setIsOpen(!isOpen)}
          id="mobile-menu-toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Links Left */}
        <div className="hidden md:flex gap-8 items-center" id="desktop-links-left">
          {navLinks.slice(0, 2).map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-[0.2em] font-medium hover:opacity-50 transition-opacity"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Logo */}
        <a href="#" className="absolute left-1/2 -translate-x-1/2" id="nav-logo">
          <h1 className="text-3xl font-display font-black tracking-tighter italic">
            {BRAND_NAME}
          </h1>
        </a>

        {/* Desktop Links Right + Icons */}
        <div className="flex gap-6 items-center" id="nav-actions">
          <div className="hidden md:flex gap-8 items-center mr-4">
            {navLinks.slice(2).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] font-medium hover:opacity-50 transition-opacity"
              >
                {link.name}
              </a>
            ))}
          </div>
          <button className="p-2 hover:opacity-50 transition-opacity" id="search-btn">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button className="p-2 hover:opacity-50 transition-opacity relative" id="cart-btn">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-black rounded-full" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <motion.div
        initial={false}
        animate={isOpen ? { x: 0 } : { x: "-100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-0 top-[72px] bg-[#FDFCF7] z-40 md:hidden flex flex-col p-8 gap-8 border-t border-black/5"
        id="mobile-drawer"
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="text-4xl font-display font-light border-b border-black/10 pb-4"
          >
            {link.name}
          </a>
        ))}
        <div className="mt-auto flex flex-col gap-4 text-xs uppercase tracking-widest opacity-60">
          <a href="#">Account</a>
          <a href="#">Support</a>
          <a href="#">Shipping & Returns</a>
        </div>
      </motion.div>
    </motion.nav>
  );
}
