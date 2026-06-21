"use client";

import React from "react";
import Image from "next/image";
import { ZoomIn, Camera } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animate";

const galleryItems = [
  {
    title: "Modern Treatment Room",
    category: "Equipment",
    image: "/images/clinic_chair.png",
    gridSpan: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Patient Consultation",
    category: "Patient Care",
    image: "/images/hero_consultation.png",
    gridSpan: "md:col-span-1 md:row-span-1",
  },
  {
    title: "State-of-the-Art Endodontics",
    category: "Technology",
    image: "/images/treatment_root_canal.png",
    gridSpan: "md:col-span-1 md:row-span-2",
  },
  {
    title: "Aesthetic Restoration Setup",
    category: "Cosmetics",
    image: "/images/treatment_whitening.png",
    gridSpan: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Precision Implantology Tools",
    category: "Diagnostics",
    image: "/images/treatment_implant.png",
    gridSpan: "md:col-span-2 md:row-span-1",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn className="space-y-4">
            <span className="text-sm font-bold text-brand-secondary tracking-widest uppercase">
              GALLERY
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 leading-tight">
              Clinic &amp; Treatment Gallery
            </h2>
            <p className="text-slate-500 font-medium text-base sm:text-lg">
              Take a virtual tour of Laasyam Dental Clinic, featuring clean sterilization setups, advanced equipment, and comfortable spaces.
            </p>
          </FadeIn>
        </div>

        {/* Masonry Layout */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          {galleryItems.map((item, idx) => (
            <StaggerItem
              key={idx}
              className={`group relative rounded-[28px] overflow-hidden shadow-sm border border-slate-100/50 bg-slate-50 ${item.gridSpan}`}
            >
              {/* Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />

              {/* Luxury gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Glassmorphic category tag */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-bold text-brand-primary shadow-sm">
                {item.category}
              </div>

              {/* Zoom Indicator Icon */}
              <div className="absolute top-4 right-4 p-2 rounded-full bg-teal-500/10 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <ZoomIn className="w-4 h-4 text-white" />
              </div>

              {/* Text Info */}
              <div className="absolute bottom-0 left-0 w-full p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-base sm:text-lg font-heading font-bold leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 font-semibold mt-1 tracking-wider uppercase flex items-center">
                  <Camera className="w-3.5 h-3.5 mr-1" /> Laasyam Campus
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
