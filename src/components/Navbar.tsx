"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of the navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#F8FAFC]/80 backdrop-blur-md border-b border-teal-500/10 shadow-premium py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="flex items-center space-x-2 focus:outline-none"
            >
              <div className="relative w-[64px] h-[64px] sm:w-[72px] sm:h-[72px]">
                <Image
                  src="/logo.png"
                  alt="Laasyam Dental Clinic Logo"
                  fill
                  priority
                  className="object-contain mix-blend-multiply"
                />
              </div>
            </a>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="relative text-sm font-semibold text-slate-600 hover:text-brand-primary transition-colors py-2 group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-secondary transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Primary CTA */}
            <div className="hidden sm:flex items-center space-x-4">
              <a
                href="tel:+918886366668"
                className="flex items-center space-x-1 text-slate-700 hover:text-brand-primary font-semibold transition-colors mr-2"
              >
                <Phone className="w-4 h-4 text-brand-secondary" />
                <span className="text-sm">+91 88863 66668</span>
              </a>
              
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="relative px-6 py-2.5 bg-brand-primary text-white rounded-full text-sm font-bold shadow-premium hover:shadow-premium-hover transition-all duration-300 overflow-hidden hover:scale-105 active:scale-95 group"
              >
                <span className="relative z-10">Book Appointment</span>
                <span className="absolute inset-0 bg-gradient-to-r from-brand-secondary to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </div>

            {/* Mobile Hamburguer */}
            <div className="lg:hidden flex items-center space-x-3">
              <a
                href="tel:+918886366668"
                className="sm:hidden p-2 text-slate-700 hover:text-brand-primary transition-colors"
                aria-label="Call clinic"
              >
                <Phone className="w-5 h-5 text-brand-secondary" />
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-slate-700 hover:text-brand-primary transition-colors focus:outline-none"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] sm:top-[80px] bg-white border-b border-slate-100 shadow-xl z-40 lg:hidden overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block px-4 py-2.5 text-base font-semibold text-slate-700 hover:bg-teal-50 hover:text-brand-primary rounded-xl transition-all"
                >
                  {item.label}
                </a>
              ))}
              
              <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3 px-4">
                <a
                  href="tel:+918886366668"
                  className="flex items-center justify-center space-x-2 text-slate-700 font-semibold py-2"
                >
                  <Phone className="w-4 h-4 text-brand-secondary" />
                  <span>+91 88863 66668</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="w-full text-center py-3 bg-brand-primary text-white rounded-full font-bold shadow-md hover:shadow-lg transition-all"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
