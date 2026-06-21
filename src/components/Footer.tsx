"use client";

import React from "react";
import Image from "next/image";
import { Phone, MapPin, Clock, ArrowRight, Heart } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Doctors", href: "#doctors" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  const coreServices = [
    { label: "Dental Implants", href: "#services" },
    { label: "Root Canal Treatment", href: "#services" },
    { label: "Teeth Whitening", href: "#services" },
    { label: "Orthodontics", href: "#services" },
    { label: "Smile Makeover", href: "#services" },
    { label: "Cosmetic Dentistry", href: "#services" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetElement = document.querySelector(href);
      if (targetElement) {
        const offset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-20 pb-8 relative overflow-hidden">
      {/* Decorative dark background details */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-teal-500/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800">
          
          {/* Logo & Description */}
          <div className="lg:col-span-4 space-y-6">
            <div className="relative w-[80px] h-[80px] bg-white rounded-2xl p-2 flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="Laasyam Dental Clinic Logo"
                fill
                className="object-contain p-1"
              />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed font-semibold">
              Delivering high-end, comfortable dental treatments in Hyderabad. Combining specialist expertise with advanced diagnostic technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm text-slate-400 hover:text-brand-secondary transition-colors inline-flex items-center group font-medium"
                  >
                    <ArrowRight className="w-3 h-3 mr-1.5 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {coreServices.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    onClick={(e) => handleLinkClick(e, service.href)}
                    className="text-sm text-slate-400 hover:text-brand-secondary transition-colors inline-flex items-center group font-medium"
                  >
                    <ArrowRight className="w-3 h-3 mr-1.5 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Contact & timings */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact Info</h4>
              <ul className="space-y-3.5 text-sm font-semibold text-slate-400">
                <li className="flex items-start space-x-2.5">
                  <MapPin className="w-4 h-4 text-brand-secondary mt-0.5 flex-shrink-0" />
                  <span>
                    Opp. Pagidi Balreddy Function Hall, Gajularamaram Main Road, Hyderabad – 500055
                  </span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Phone className="w-4 h-4 text-brand-secondary flex-shrink-0" />
                  <a href="tel:+918886366668" className="hover:text-white transition-colors">
                    +91 88863 66668
                  </a>
                </li>
                <li className="flex items-start space-x-2.5">
                  <Clock className="w-4 h-4 text-brand-secondary mt-0.5 flex-shrink-0" />
                  <span className="space-y-1">
                    <span className="block">Mon - Sat: 10:00 AM - 9:00 PM</span>
                    <span className="block text-teal-400">Sunday: 10:00 AM - 2:00 PM</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold uppercase tracking-wider text-slate-500">
          <div>
            © {new Date().getFullYear()} Laasyam Dental Clinic. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-1">
            <span>Designed with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse-slow" />
            <span>for healthy smiles</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
