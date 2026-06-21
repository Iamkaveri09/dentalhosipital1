"use client";

import React from "react";
import { Star, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/ui/Animate";

const reviews = [
  {
    name: "Srinivas Rao",
    role: "Local Guide",
    avatarBg: "from-teal-500 to-emerald-600",
    rating: 5,
    date: "1 week ago",
    content: "Excellent treatment at Laasyam Dental Clinic. Dr. Rohit explained the root canal procedure clearly and made it completely pain-free. The sterilization protocols are top-notch. Highly recommended!",
  },
  {
    name: "Priya Sharma",
    role: "Patient",
    avatarBg: "from-sky-500 to-indigo-600",
    rating: 5,
    date: "3 weeks ago",
    content: "I got my teeth whitening and smile makeover done here. The results are amazing! The clinic looks extremely clean, modern and luxurious. Dr. Laasya is very friendly and patient.",
  },
  {
    name: "Mohammed Ali",
    role: "Local Guide",
    avatarBg: "from-amber-500 to-orange-600",
    rating: 5,
    date: "1 month ago",
    content: "Laasyam is definitely the best dental clinic in Gajularamaram. I went for dental implants. The doctor was highly experienced and used advanced digital scans. Very comfortable experience.",
  },
  {
    name: "Kavitha Reddy",
    role: "Patient",
    avatarBg: "from-rose-500 to-pink-600",
    rating: 5,
    date: "2 months ago",
    content: "Superb treatment. Very neat and clean environment. They treat patients with utmost care. The booking process was simple and they followed strict hygiene. Five stars!",
  },
  {
    name: "Anil Kumar",
    role: "Patient",
    avatarBg: "from-teal-600 to-cyan-700",
    rating: 5,
    date: "3 months ago",
    content: "Brought my daughter for dental crowns. The doctors are highly patient with children. The pain was minimal and the treatment was very fast. Very happy with the service.",
  },
];

export default function Testimonials() {
  // Double the reviews array for the infinite carousel marquee effect
  const doubleReviews = [...reviews, ...reviews];

  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden relative">
      {/* Decorative gradient blur */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-teal-500/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn className="space-y-4">
            <span className="text-sm font-bold text-brand-secondary tracking-widest uppercase">
              REVIEWS
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 leading-tight">
              Loved by 10,000+ Happy Patients
            </h2>
            <p className="text-slate-500 font-medium text-base sm:text-lg">
              Here is what our patients say about their experience at Laasyam Dental Clinic in Gajularamaram.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Infinite Scrolling Marquee */}
      <div className="relative w-full overflow-hidden py-4 select-none">
        {/* Blur gradients for carousel edges */}
        <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-scroll-carousel hover:[animation-play-state:paused] transition-all">
          {doubleReviews.map((review, idx) => (
            <div
              key={idx}
              className="w-[290px] sm:w-[360px] mx-4 p-6 sm:p-8 rounded-[24px] bg-white border border-slate-100 shadow-premium flex flex-col justify-between flex-shrink-0 relative"
            >
              {/* Google Verified Review Badge */}
              <div className="absolute top-6 right-6 flex items-center space-x-1 text-slate-300 group">
                <span className="text-[10px] font-bold text-slate-400 tracking-wider">Google</span>
                <ShieldCheck className="w-3.5 h-3.5 text-teal-500 fill-teal-50" />
              </div>

              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm text-slate-600 leading-relaxed font-medium line-clamp-5">
                  "{review.content}"
                </p>
              </div>

              {/* Patient Profile */}
              <div className="flex items-center space-x-3 pt-6 mt-6 border-t border-slate-50">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.avatarBg} flex items-center justify-center text-white font-bold text-sm shadow-inner`}>
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 leading-tight">
                    {review.name}
                  </h4>
                  <p className="text-[10px] font-bold text-slate-400">
                    {review.role} • {review.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
