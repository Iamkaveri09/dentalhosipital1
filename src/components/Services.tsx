"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, Calendar, ShieldCheck, Heart, ArrowUpRight, Cpu, Microscope, Smile } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animate";

const services = [
  {
    title: "Dental Implants",
    image: "/images/treatment_implant.png",
    icon: <Cpu className="w-5 h-5" />,
    description: "Permanent, natural-looking replacement for missing teeth using medical-grade biocompatible titanium roots.",
  },
  {
    title: "Root Canal Treatment",
    image: "/images/treatment_root_canal.png",
    icon: <Microscope className="w-5 h-5" />,
    description: "Highly precise, pain-free microscopic endodontic procedures to save infected teeth and relieve pain.",
  },
  {
    title: "Teeth Whitening",
    image: "/images/treatment_whitening.png",
    icon: <Sparkles className="w-5 h-5" />,
    description: "Advanced clinical whitening systems that remove deep stains and brighten your smile by several shades in one visit.",
  },
  {
    title: "Orthodontics",
    image: "/images/clinic_chair.png", // Reuse high-tech clinic chair
    icon: <Smile className="w-5 h-5" />,
    description: "Traditional braces and clear aligners to correct misalignment and create perfectly balanced smiles.",
  },
  {
    title: "Smile Makeover",
    image: "/images/treatment_whitening.png", // Reuse whitening representing smile makeover
    icon: <Sparkles className="w-5 h-5" />,
    description: "A comprehensive cosmetic combination of veneers, crowns, and contouring for your ideal smile.",
  },
  {
    title: "Pediatric Dentistry",
    image: "/images/hero_consultation.png", // Reuse friendly consultation
    icon: <Heart className="w-5 h-5 animate-pulse-slow" />,
    description: "Gentle, stress-free dental care designed specifically to keep children comfortable and build healthy habits.",
  },
  {
    title: "Dental Crowns",
    image: "/images/treatment_implant.png", // Reuse implant representing crowns
    icon: <ShieldCheck className="w-5 h-5" />,
    description: "Premium, durable zirconia or ceramic crowns that restore strength and beauty to damaged teeth.",
  },
  {
    title: "Cosmetic Dentistry",
    image: "/images/treatment_whitening.png", // Reuse whitening
    icon: <Sparkles className="w-5 h-5" />,
    description: "Custom bonding, veneers, and aesthetic treatments to correct chips, gaps, and minor imperfections.",
  },
];

const featureStrip = [
  { icon: <ShieldCheck className="w-5 h-5 text-teal-600" />, label: "Advanced Technology" },
  { icon: <Smile className="w-5 h-5 text-teal-600" />, label: "Expert Dentists" },
  { icon: <Heart className="w-5 h-5 text-teal-600 fill-teal-600/10" />, label: "Patient Comfort" },
  { icon: <Calendar className="w-5 h-5 text-teal-600" />, label: "Flexible Appointments" },
];

export default function Services() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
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

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn className="space-y-4">
            <span className="text-sm font-bold text-brand-secondary tracking-widest uppercase">
              SERVICES
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 leading-tight">
              Complete Dental Care Under One Roof
            </h2>
            <p className="text-slate-500 font-medium text-base sm:text-lg">
              Advanced treatments, experienced specialists, and modern technology for healthy smiles.
            </p>
          </FadeIn>
        </div>

        {/* Services Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <StaggerItem
              key={idx}
              className="group flex flex-col h-full rounded-[24px] bg-slate-50 border border-slate-100 hover:border-teal-500/20 hover:bg-white overflow-hidden shadow-sm hover:shadow-premium transition-all duration-500"
            >
              {/* Image Block */}
              <div className="relative w-full h-[180px] overflow-hidden">
                <Image
                  src={service.image}
                  alt={`${service.title} treatment`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-slate-900/10 to-transparent" />
                <div className="absolute top-4 left-4 p-2 rounded-xl bg-white/95 backdrop-blur-sm text-brand-primary shadow-sm">
                  {service.icon}
                </div>
              </div>

              {/* Text Block */}
              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-heading font-black text-slate-800 transition-colors group-hover:text-brand-primary">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>

                <button
                  onClick={handleScrollToContact}
                  className="inline-flex items-center text-xs font-bold text-brand-primary group-hover:text-brand-secondary transition-colors uppercase tracking-wider space-x-1 hover:underline self-start"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Feature strip below */}
        <FadeIn delay={0.2} className="mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-3xl bg-slate-50 border border-slate-100/80 shadow-inner">
            {featureStrip.map((feature, idx) => (
              <div key={idx} className="flex items-center justify-center space-x-3 text-center md:text-left">
                <span className="flex-shrink-0 p-2 rounded-xl bg-white text-brand-primary shadow-sm">
                  {feature.icon}
                </span>
                <span className="text-sm font-bold text-slate-700">
                  {feature.label}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
