"use client";

import React from "react";
import Image from "next/image";
import { Star, ArrowRight, Phone, ShieldCheck, Heart, Cpu } from "lucide-react";
import { FadeIn, FadeInLeft, FadeInRight, Floating } from "@/components/ui/Animate";

export default function Hero() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.querySelector("#contact");
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const trustIndicators = [
    { icon: <Star className="w-5 h-5 text-amber-500 fill-amber-500" />, text: "4.9 Google Rating" },
    { icon: <Cpu className="w-5 h-5 text-teal-600" />, text: "Advanced Treatments" },
    { icon: <Heart className="w-5 h-5 text-teal-600 fill-teal-600/10" />, text: "Patient First Care" },
    { icon: <ShieldCheck className="w-5 h-5 text-teal-600" />, text: "Modern Sterilization" },
  ];

  const floatingCards = [
    { title: "Smile Design", top: "10%", left: "-5%", delay: 0 },
    { title: "Dental Implants", bottom: "15%", left: "-10%", delay: 1 },
    { title: "Root Canal", top: "25%", right: "-8%", delay: 2 },
    { title: "Teeth Whitening", bottom: "8%", right: "-5%", delay: 3 },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-50/50 via-white to-sky-50/30"
    >
      {/* Decorative luxury gradient background circles */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-teal-500/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-sky-500/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading and CTAs */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <FadeInLeft delay={0.1} className="space-y-4">
              {/* Trust Badge */}
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200/50 shadow-sm">
                <span className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  ))}
                </span>
                <span className="text-xs font-bold text-teal-900 tracking-wider">
                  HYDERABAD'S PREFERED CLINIC
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black text-slate-900 leading-tight">
                Transforming Smiles with <span className="text-brand-primary bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">Precision &amp; Care</span>
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Trusted dental care in Hyderabad with advanced technology, experienced specialists, and patient-first treatment.
              </p>
            </FadeInLeft>

            {/* CTAs */}
            <FadeInLeft delay={0.2} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="w-full sm:w-auto px-8 py-4 bg-brand-primary text-white rounded-full text-base font-bold shadow-premium hover:shadow-premium-hover hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2 group"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="tel:+918886366668"
                className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200/80 text-slate-800 rounded-full text-base font-bold shadow-sm hover:border-teal-500/20 hover:shadow-premium transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4 text-brand-secondary" />
                <span>Call Now</span>
              </a>
            </FadeInLeft>

            {/* Trust Indicators Grid */}
            <FadeInLeft delay={0.3} className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 pt-4">
              {trustIndicators.map((indicator, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 rounded-2xl bg-white/70 backdrop-blur-sm border border-slate-100 shadow-sm"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center">
                    {indicator.icon}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-700">
                    {indicator.text}
                  </span>
                </div>
              ))}
            </FadeInLeft>
          </div>

          {/* Right Column: Interactive Consultation Image and Floating Badges */}
          <div className="lg:col-span-6 flex justify-center relative mt-8 lg:mt-0">
            <FadeInRight delay={0.2} className="relative w-[280px] h-[340px] sm:w-[420px] sm:h-[500px]">
              
              {/* Luxury Frame Border */}
              <div className="absolute inset-0 border-[3px] border-brand-primary/10 rounded-[48px] scale-105" />
              
              {/* Main Consultation Image with premium styling */}
              <div className="absolute inset-0 overflow-hidden rounded-[36px] shadow-2xl border-4 border-white">
                <Image
                  src="/images/hero_consultation.png"
                  alt="Laasyam Dental Clinic consultation"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Decorative circle ornament */}
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-brand-secondary/10 -z-10 blur-sm" />

              {/* Floating Cards Overlay */}
              {floatingCards.map((card, idx) => (
                <Floating
                  key={idx}
                  amplitude={6 + idx}
                  speed={3.5 + idx * 0.5}
                  className="absolute hidden md:block"
                  style={{
                    top: card.top,
                    bottom: card.bottom,
                    left: card.left,
                    right: card.right,
                  }}
                >
                  <div className="px-5 py-3 rounded-2xl glass-panel shadow-premium border border-white/60 text-slate-800 font-heading font-bold text-xs lg:text-sm tracking-wide whitespace-nowrap hover:scale-105 transition-transform duration-300">
                    <span className="mr-1.5 text-brand-secondary font-sans font-normal">✦</span>
                    {card.title}
                  </div>
                </Floating>
              ))}

              {/* Mobile-only badges list overlay under the image */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex md:hidden items-center justify-center space-x-2 w-full max-w-[280px]">
                <div className="px-3 py-1.5 rounded-full bg-brand-primary text-white text-[10px] font-bold shadow-md">
                  🦷 Smile Design
                </div>
                <div className="px-3 py-1.5 rounded-full bg-brand-secondary text-white text-[10px] font-bold shadow-md">
                  ✨ Implants
                </div>
              </div>

            </FadeInRight>
          </div>

        </div>
      </div>
    </section>
  );
}
