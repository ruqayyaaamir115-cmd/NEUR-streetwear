/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const BRAND_NAME = "NEUR.";
export const BRAND_TAGLINE = "Redefining Minimalist Streetwear.";

export const COLORS = {
  primary: "#0A0A0A", // Rich Black
  secondary: "#F5F5F0", // Warm Off-white
  accent: "#D4D4D4", // Soft Gray
  muted: "#737373", // Muted Gray
  cream: "#FDFCF7",
};

export const CATEGORIES = [
  { id: "outerwear", name: "Outerwear", image: "https://picsum.photos/seed/fashion1/800/1200" },
  { id: "essentials", name: "Essentials", image: "https://picsum.photos/seed/fashion2/800/1200" },
  { id: "accessories", name: "Accessories", image: "https://picsum.photos/seed/fashion3/800/1200" },
  { id: "footwear", name: "Footwear", image: "https://picsum.photos/seed/fashion4/800/1200" },
];

export const PRODUCTS = [
  {
    id: 1,
    name: "Oversized Heavyweight Hoodie",
    price: 85,
    category: "Outerwear",
    image: "https://picsum.photos/seed/hoodie1/600/800",
    isNew: true,
  },
  {
    id: 2,
    name: "Technical Cargo Pants",
    price: 120,
    category: "Outerwear",
    image: "https://picsum.photos/seed/cargo1/600/800",
    isNew: true,
  },
  {
    id: 3,
    name: "Minimalist Mockneck Tee",
    price: 45,
    category: "Essentials",
    image: "https://picsum.photos/seed/tee1/600/800",
    isNew: false,
  },
  {
    id: 4,
    name: "Structured Wool Overcoat",
    price: 240,
    category: "Outerwear",
    image: "https://picsum.photos/seed/coat1/600/800",
    isNew: false,
  },
  {
    id: 5,
    name: "Essential Tote Bag",
    price: 35,
    category: "Accessories",
    image: "https://picsum.photos/seed/bag1/600/800",
    isNew: true,
  },
  {
    id: 6,
    name: "Monochrome High-Top Sneakers",
    price: 160,
    category: "Footwear",
    image: "https://picsum.photos/seed/shoes1/600/800",
    isNew: false,
  },
];

export const REVIEWS = [
  {
    id: 1,
    author: "Alex Rivera",
    rating: 5,
    text: "The quality is unmatched. The oversized fit is exactly what I was looking for.",
    date: "2 days ago",
  },
  {
    id: 2,
    author: "Jordan Lee",
    rating: 5,
    text: "Minimalist perfection. NEUR has become my go-to for daily essentials.",
    date: "1 week ago",
  },
  {
    id: 3,
    author: "Sam Wilson",
    rating: 4,
    text: "Great aesthetic. The shipping took a bit longer but the coat is worth every penny.",
    date: "2 weeks ago",
  },
];

export const FAQS = [
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for all unworn items in their original packaging.",
  },
  {
    question: "How do I find my size?",
    answer: "Check our comprehensive size guide located in the main navigation or on any product page.",
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship to over 50 countries worldwide. Shipping costs vary by location.",
  },
];
