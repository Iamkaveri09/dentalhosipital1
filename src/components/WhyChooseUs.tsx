"use client";

import React from "react";
import { Users, HeartHandshake, ShieldCheck, Laptop } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animate";

export default function WhyChooseUs() {
  const cards = [
    {
      icon: <Users className="w-8 h-8 text-teal-600" />,
      title: "Experienced Specialists",
      description: "Our team consists of highly skilled MDS dentists specializing in orthodontics, implants, root canals, and cosmetic design.",
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-teal-600" />,
      title: "Patient-Centered Care",
      description: "We design treatment plans specifically around your goals, schedule, and comfort, ensuring an approachable dental experience.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-teal-600" />,
      title: "Strict Sterilization",
      description: "Your safety is our absolute priority. We employ multi-tier sterilization and strict clinical hygiene protocols on all equipment.",
    },
    {
      icon: <Laptop className="w-8 h-8 text-teal-600" />,
      title: "Modern Technology",
      description: "Equipped with state-of-the-art diagnostic imaging, digital scans, and modern clinical systems for precise, efficient diagnoses.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-10 w-96 h-96 rounded-full bg-teal-500/5 blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn className="space-y-4">
            <span className="text-sm font-bold text-brand-secondary tracking-widest uppercase">
              WHY CHOOSE US
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 leading-tight">
              A Higher Standard of Dental Excellence
            </h2>
            <p className="text-slate-500 font-medium text-base sm:text-lg">
              We focus on delivering high-quality, clinical precision while making your visit as relaxed and stress-free as possible.
            </p>
          </FadeIn>
        </div>

        {/* Grid Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, idx) => (
            <StaggerItem
              key={idx}
              className="group relative p-8 rounded-3xl bg-white border border-slate-100/80 shadow-premium transition-all duration-500 hover:-translate-y-2 hover:shadow-premium-hover hover:border-teal-500/20"
            >
              {/* Subtle hover background glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-50/0 to-teal-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Outer card glow ring */}
              <div className="absolute -inset-px rounded-3xl border border-transparent group-hover:border-teal-500/10 group-hover:shadow-premium-glow pointer-events-none transition-all duration-500" />

              <div className="relative z-10 space-y-5">
                {/* Icon block */}
                <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white">
                  <span className="group-hover:text-white transition-colors duration-300">
                    {React.cloneElement(card.icon, {
                      className: "w-6 h-6 text-teal-700 transition-colors duration-300 group-hover:text-white"
                    })}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg font-heading font-bold text-slate-800 transition-colors duration-300 group-hover:text-brand-primary">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    {card.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
