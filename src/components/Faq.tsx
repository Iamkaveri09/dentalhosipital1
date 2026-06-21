"use client";

import React from "react";
import { Accordion } from "@/components/ui/Accordion";
import { HelpCircle } from "lucide-react";
import { FadeIn } from "@/components/ui/Animate";

const faqItems = [
  {
    id: 1,
    question: "Is Root Canal painful?",
    answer: "No, root canal treatment is not painful. At Laasyam Dental Clinic, we use advanced local anesthetics and microscopic rotary techniques that make the entire procedure virtually pain-free. In fact, root canals are designed to relieve the intense pain caused by tooth decay or infection.",
  },
  {
    id: 2,
    question: "Do you treat children?",
    answer: "Yes, we do! We provide specialized pediatric dental treatments in a gentle, reassuring environment. Our dentists are trained to handle children's dental fears and make their clinical visits approachable, fun, and stress-free.",
  },
  {
    id: 3,
    question: "How long does Teeth Whitening last?",
    answer: "Typically, professional clinical teeth whitening results can last from 1 to 2 years. The longevity of the brightness depends on your daily habits—reducing consumption of staining agents like tea, coffee, and turmeric, avoiding smoking, and keeping up with regular teeth cleaning appointments.",
  },
  {
    id: 4,
    question: "How can I book an appointment?",
    answer: "Booking is very easy! You can fill out the interactive appointment form below on this website, call us directly at +91 88863 66668, or click our floating WhatsApp action button to chat with our reception team instantly to secure your preferred slot.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-teal-500/5 blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn className="space-y-4">
            <span className="text-sm font-bold text-brand-secondary tracking-widest uppercase">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 font-medium text-base sm:text-lg">
              Have questions about treatments? Find fast answers from our dental experts.
            </p>
          </FadeIn>
        </div>

        {/* Accordion list */}
        <FadeIn delay={0.2}>
          <Accordion items={faqItems} />
        </FadeIn>

        {/* Quick Help Card */}
        <FadeIn delay={0.3} className="mt-12 text-center p-6 rounded-3xl bg-slate-50 border border-slate-100/80">
          <p className="text-sm font-bold text-slate-600 flex items-center justify-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-brand-primary" />
            Still have questions? Call us directly at
            <a href="tel:+918886366668" className="text-brand-primary hover:underline font-extrabold">
              +91 88863 66668
            </a>
          </p>
        </FadeIn>

      </div>
    </section>
  );
}
