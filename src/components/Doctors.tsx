"use client";

import React from "react";
import Image from "next/image";
import { Star, ShieldCheck, Calendar, Phone, Award } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animate";

const doctors = [
  {
    name: "Dr. Laasya Reddy, MDS",
    image: "/images/dr_laasya.png",
    specialization: "Lead Orthodontist & Smile Designer",
    experience: "12+ Years Experience",
    bio: "Dedicated to creating beautiful, confident smiles. Specialized in clear aligners, cosmetic veneers, pediatric orthodontics, and high-end smile makeovers.",
    qualifications: ["MDS - Orthodontics", "Certified Invisalign Provider", "Member of Indian Dental Association"],
  },
  {
    name: "Dr. K. Rohit, MDS",
    image: "/images/dr_rohit.png",
    specialization: "Implantologist & Endodontic Specialist",
    experience: "10+ Years Experience",
    bio: "Committed to comfortable, pain-free treatments. Specialized in micro-guided dental implants, single-visit root canals, and advanced restorative dentistry.",
    qualifications: ["MDS - Conservative Dentistry", "Implantology Fellowship (ICOI)", "Advanced Endodontics Training"],
  },
];

export default function Doctors() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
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
    <section id="doctors" className="py-24 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-teal-500/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn className="space-y-4">
            <span className="text-sm font-bold text-brand-secondary tracking-widest uppercase">
              EXPERT DOCTORS
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 leading-tight">
              Meet Our Specialist Dentists
            </h2>
            <p className="text-slate-500 font-medium text-base sm:text-lg">
              Experienced, compassionate MDS specialists dedicated to providing advanced, patient-first clinical care.
            </p>
          </FadeIn>
        </div>

        {/* Doctor Cards Grid */}
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {doctors.map((doctor, idx) => (
            <StaggerItem
              key={idx}
              className="flex flex-col md:flex-row rounded-[32px] bg-white border border-slate-100 shadow-premium overflow-hidden hover:shadow-premium-hover transition-all duration-500 hover:-translate-y-1.5"
            >
              {/* Doctor Image Block */}
              <div className="relative w-full md:w-[240px] h-[300px] md:h-auto flex-shrink-0">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900/50 md:from-slate-900/10 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 md:hidden text-white">
                  <span className="px-3 py-1 rounded-full bg-brand-primary text-xs font-bold shadow-md">
                    {doctor.experience}
                  </span>
                </div>
              </div>

              {/* Doctor Details Block */}
              <div className="p-8 flex flex-col justify-between space-y-6 flex-grow">
                <div className="space-y-4">
                  {/* Name and Tag */}
                  <div className="space-y-1">
                    <div className="hidden md:inline-block px-3 py-1 rounded-full bg-teal-50 text-brand-primary text-xs font-bold border border-teal-200/30">
                      {doctor.experience}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-heading font-black text-slate-800 pt-1">
                      {doctor.name}
                    </h3>
                    <p className="text-sm font-semibold text-brand-secondary">
                      {doctor.specialization}
                    </p>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    {doctor.bio}
                  </p>

                  {/* Qualifications */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center">
                      <Award className="w-3.5 h-3.5 text-teal-600 mr-1" /> Credentials
                    </h4>
                    <ul className="grid grid-cols-1 gap-1.5">
                      {doctor.qualifications.map((qual, qIdx) => (
                        <li key={qIdx} className="text-xs text-slate-600 font-semibold flex items-center space-x-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary flex-shrink-0" />
                          <span>{qual}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={handleScrollToContact}
                  className="w-full py-3 px-6 bg-slate-50 hover:bg-brand-primary text-slate-700 hover:text-white rounded-2xl text-xs sm:text-sm font-bold border border-slate-100 hover:border-brand-primary transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Consultation</span>
                </button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
