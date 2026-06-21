"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, Heart, Award, Shield } from "lucide-react";
import { FadeIn, FadeInLeft, FadeInRight, StaggerContainer, StaggerItem } from "@/components/ui/Animate";

export default function About() {
  const stats = [
    { value: "10,000+", label: "Patients Treated" },
    { value: "15+", label: "Years Experience" },
    { value: "4.9★", label: "Patient Satisfaction" },
    { value: "98%", label: "Treatment Success" },
  ];

  const features = [
    { icon: <Heart className="w-5 h-5 text-teal-600 fill-teal-600/10" />, title: "Patient-First Care", desc: "Every treatment is customized to your comfort and health goals." },
    { icon: <Award className="w-5 h-5 text-teal-600" />, title: "Painless Procedures", desc: "Advanced anesthesia and gentle techniques minimize discomfort." },
    { icon: <Shield className="w-5 h-5 text-teal-600" />, title: "Advanced Equipment", desc: "High-precision diagnostic and treatment systems for predictable results." },
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Image and Stats */}
          <div className="lg:col-span-6 space-y-8 order-2 lg:order-1">
            <FadeInLeft className="relative w-full h-[300px] sm:h-[400px] rounded-[36px] overflow-hidden shadow-xl border-4 border-slate-50">
              <Image
                src="/images/clinic_chair.png"
                alt="Laasyam Dental Clinic clinical operatory"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </FadeInLeft>

            {/* Statistics Grid */}
            <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, idx) => (
                <StaggerItem
                  key={idx}
                  className="p-5 rounded-3xl bg-slate-50 border border-slate-100/80 text-center hover:bg-teal-50/20 hover:border-teal-500/10 transition-colors"
                >
                  <div className="text-2xl sm:text-3xl font-heading font-black text-brand-primary">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wide leading-tight">
                    {stat.label}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Right Column: Text & Features */}
          <div className="lg:col-span-6 space-y-8 order-1 lg:order-2">
            <FadeInRight className="space-y-4">
              <div className="text-sm font-bold text-brand-secondary tracking-widest uppercase">
                ABOUT US
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 leading-tight">
                About Laasyam Dental Clinic
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
                We combine compassionate care with advanced dental technology to deliver predictable, comfortable results. Our clinic in Gajularamaram follows strict sterilization protocols and modern treatment workflows to make dentistry approachable and reassuring.
              </p>
            </FadeInRight>

            {/* Feature Cards Stack */}
            <StaggerContainer className="space-y-4">
              {features.map((feature, idx) => (
                <StaggerItem
                  key={idx}
                  className="flex items-start space-x-4 p-5 rounded-2xl border border-slate-100 hover:border-teal-500/10 hover:shadow-premium bg-slate-50/50 hover:bg-white transition-all duration-300"
                >
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center">
                    {feature.icon}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-heading font-bold text-slate-800">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium">
                      {feature.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* Mission Card Quote */}
            <FadeInRight delay={0.1}>
              <div className="p-6 rounded-3xl bg-teal-900 text-teal-50 border border-teal-800 shadow-lg relative overflow-hidden">
                {/* Decorative background shape */}
                <div className="absolute right-0 bottom-0 w-24 h-24 rounded-full bg-teal-700/20 translate-x-8 translate-y-8" />
                
                <p className="italic text-base md:text-lg font-medium leading-relaxed relative z-10">
                  "Our mission is to make every dental visit comfortable, affordable and stress-free."
                </p>
                <div className="mt-3 text-xs font-bold uppercase tracking-wider text-teal-300 relative z-10">
                  — Laasyam Commitment
                </div>
              </div>
            </FadeInRight>
          </div>

        </div>
      </div>
    </section>
  );
}
