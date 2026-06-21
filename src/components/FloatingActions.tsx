"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Phone, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 items-end">
      
      {/* WhatsApp Floating CTA */}
      <a
        href="https://wa.me/918886366668?text=Hi%20Laasyam%20Dental%20Clinic%2C%20I%20would%20like%20to%20enquire%20about%20dental%20treatments."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-premium hover:shadow-premium-hover flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group relative"
        aria-label="Chat on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-6 h-6 text-white"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.388 2.016 13.91 1.01 11.28 1.01c-5.436 0-9.86 4.37-9.864 9.8.001 1.73.488 3.42 1.413 4.904l-.994 3.633 3.742-.977zm11.567-5.64c-.29-.145-1.716-.847-1.978-.942-.262-.096-.453-.145-.642.145-.19.29-.738.942-.905 1.134-.167.19-.333.213-.623.068-.29-.145-1.223-.45-2.33-1.439-.86-.767-1.44-1.716-1.608-2.007-.168-.29-.018-.447.127-.591.13-.13.29-.338.436-.508.145-.17.193-.29.29-.483.097-.19.048-.36-.024-.508-.072-.145-.642-1.547-.88-2.124-.23-.557-.464-.48-.642-.49-.166-.01-.357-.01-.548-.01-.19 0-.501.071-.762.357-.262.29-.998.977-.998 2.383 0 1.406 1.022 2.763 1.165 2.956.143.193 2.01 3.067 4.87 4.305.681.295 1.212.47 1.628.602.684.218 1.306.187 1.799.114.549-.081 1.716-.701 1.957-1.378.24-.677.24-1.258.17-1.378-.07-.12-.262-.19-.553-.336z"/>
        </svg>
        
        {/* Tooltip */}
        <span className="absolute right-16 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-md">
          Chat on WhatsApp
        </span>
      </a>

      {/* Call Floating CTA */}
      <a
        href="tel:+918886366668"
        className="w-14 h-14 rounded-full bg-brand-primary text-white shadow-premium hover:shadow-premium-hover flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group relative"
        aria-label="Call clinic"
      >
        <Phone className="w-6 h-6 fill-white text-brand-primary" />

        {/* Tooltip */}
        <span className="absolute right-16 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-md">
          Call +91 88863 66668
        </span>
      </a>

      {/* Scroll to Top */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-white border border-slate-100 text-slate-700 hover:text-brand-primary shadow-md hover:shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 group"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
