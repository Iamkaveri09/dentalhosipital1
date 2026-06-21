"use client";

import React, { useState } from "react";
import { Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, FadeInLeft, FadeInRight } from "@/components/ui/Animate";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    treatment: "",
    date: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const treatments = [
    "Dental Implants",
    "Root Canal Treatment",
    "Teeth Whitening",
    "Orthodontics (Aligners)",
    "Smile Makeover",
    "Pediatric Dentistry",
    "Dental Crowns",
    "Cosmetic Dentistry",
    "General Consultation",
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Please enter a valid 10-digit Indian phone number";
    }
    
    if (!formData.treatment) newErrors.treatment = "Please select a treatment";
    if (!formData.date) newErrors.date = "Please select a preferred date";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  const closeSuccessModal = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      phone: "",
      treatment: "",
      date: "",
      message: "",
    });
  };

  const sendToWhatsApp = () => {
    const text = `Hi Laasyam Dental Clinic, I would like to book an appointment.\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Treatment:* ${formData.treatment}\n*Date:* ${formData.date}\n*Message:* ${formData.message || "None"}`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/918886366668?text=${encodedText}`;
    window.open(whatsappUrl, "_blank");
    closeSuccessModal();
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-teal-50/20 via-white to-sky-50/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn className="space-y-4">
            <span className="text-sm font-bold text-brand-secondary tracking-widest uppercase">
              CONTACT &amp; BOOKING
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 leading-tight">
              Book Your Appointment Today
            </h2>
            <p className="text-slate-500 font-medium text-base sm:text-lg">
              Fill out the form below, and our clinic reception will reach out to confirm your slot, or get in touch instantly.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: Contact info & Google Map */}
          <div className="lg:col-span-5 space-y-8">
            <FadeInLeft className="space-y-6">
              
              {/* Info list */}
              <div className="space-y-4">
                {/* Location */}
                <div className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-brand-primary">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Clinic Location</h4>
                    <p className="text-sm text-slate-600 font-medium mt-1 leading-relaxed">
                      Opp. Pagidi Balreddy Function Hall,<br />
                      Gajularamaram Main Road,<br />
                      Hyderabad – 500055
                    </p>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-brand-primary">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Working Hours</h4>
                    <p className="text-sm text-slate-600 font-semibold mt-1 space-y-1">
                      <span>Mon - Sat: 10:00 AM - 9:00 PM</span>
                      <span className="block text-teal-600">Sunday: 10:00 AM - 2:00 PM</span>
                    </p>
                  </div>
                </div>

                {/* Contact numbers */}
                <div className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-brand-primary">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Direct Contact</h4>
                    <p className="text-sm text-slate-600 font-semibold mt-1">
                      <a href="tel:+918886366668" className="hover:text-brand-primary transition-colors block">
                        Phone: +91 88863 66668
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Responsive Google Map Embed */}
              <div className="relative w-full h-[240px] rounded-3xl overflow-hidden border border-slate-100 shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.2954705574345!2d78.41680587522501!3d17.517240183391866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb910db0eb2f43%3A0xe543c74b12dfcb67!2sGajularamaram%20Road%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1718973650201!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Laasyam Dental Clinic Location Map"
                ></iframe>
              </div>

            </FadeInLeft>
          </div>

          {/* Right Column: Appointment Form */}
          <div className="lg:col-span-7">
            <FadeInRight className="p-8 sm:p-10 rounded-[32px] bg-white border border-slate-100 shadow-premium">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className={`w-full px-5 py-3.5 rounded-2xl bg-slate-50/50 border text-sm font-semibold transition-all outline-none focus:bg-white ${
                        errors.name ? "border-red-500 focus:ring-1 focus:ring-red-500" : "border-slate-100 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20"
                      }`}
                    />
                    {errors.name && <p className="text-[11px] font-bold text-red-500">{errors.name}</p>}
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 9876543210"
                      className={`w-full px-5 py-3.5 rounded-2xl bg-slate-50/50 border text-sm font-semibold transition-all outline-none focus:bg-white ${
                        errors.phone ? "border-red-500 focus:ring-1 focus:ring-red-500" : "border-slate-100 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20"
                      }`}
                    />
                    {errors.phone && <p className="text-[11px] font-bold text-red-500">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Treatment required */}
                  <div className="space-y-1.5">
                    <label htmlFor="treatment" className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      Treatment Required
                    </label>
                    <select
                      id="treatment"
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleInputChange}
                      className={`w-full px-5 py-3.5 rounded-2xl bg-slate-50/50 border text-sm font-semibold transition-all outline-none focus:bg-white text-slate-700 ${
                        errors.treatment ? "border-red-500" : "border-slate-100 focus:border-teal-500"
                      }`}
                    >
                      <option value="">Select Treatment</option>
                      {treatments.map((t, idx) => (
                        <option key={idx} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {errors.treatment && <p className="text-[11px] font-bold text-red-500">{errors.treatment}</p>}
                  </div>

                  {/* Preferred Date */}
                  <div className="space-y-1.5">
                    <label htmlFor="date" className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split("T")[0]}
                      className={`w-full px-5 py-3.5 rounded-2xl bg-slate-50/50 border text-sm font-semibold transition-all outline-none focus:bg-white text-slate-700 ${
                        errors.date ? "border-red-500" : "border-slate-100 focus:border-teal-500"
                      }`}
                    />
                    {errors.date && <p className="text-[11px] font-bold text-red-500">{errors.date}</p>}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your dental concern..."
                    className="w-full px-5 py-3.5 rounded-2xl bg-slate-50/50 border border-slate-100 text-sm font-semibold transition-all outline-none focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 resize-none"
                  ></textarea>
                </div>

                {/* Form Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:flex-grow py-4 bg-brand-primary text-white rounded-2xl text-sm font-bold shadow-premium hover:shadow-premium-hover transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Request Appointment</span>
                  </button>
                  
                  <a
                    href="tel:+918886366668"
                    className="w-full sm:w-auto px-6 py-4 bg-slate-50 border border-slate-200/80 text-slate-700 rounded-2xl text-sm font-bold hover:border-teal-500/20 hover:bg-white transition-all text-center flex items-center justify-center space-x-2"
                  >
                    <span>Call Clinic</span>
                  </a>
                </div>
              </form>
            </FadeInRight>
          </div>

        </div>
      </div>

      {/* Premium Glassmorphism Success Modal */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-md p-8 rounded-[32px] bg-white border border-slate-100 shadow-2xl space-y-6 text-center"
            >
              <button
                onClick={closeSuccessModal}
                className="absolute top-5 right-5 p-1 rounded-full bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 animate-pulse-slow">
                  <CheckCircle2 className="w-10 h-10 fill-teal-50" />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-heading font-black text-slate-800">
                  Request Received!
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                  Thank you, <span className="font-extrabold text-teal-700">{formData.name}</span>. Our team will contact you shortly on <span className="font-bold text-slate-700">{formData.phone}</span> to confirm your appointment for <span className="font-bold text-slate-700">{formData.treatment}</span> on <span className="font-bold text-slate-700">{formData.date}</span>.
                </p>
              </div>

              {/* Priority confirmation WhatsApp card */}
              <div className="p-5 rounded-2xl bg-teal-50/50 border border-teal-200/20 text-left space-y-4">
                <div>
                  <h4 className="text-xs font-extrabold text-teal-800 uppercase tracking-wider">⚡ Priority Confirmation</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold mt-1">
                    Send your details directly to our WhatsApp number to instantly secure your slot.
                  </p>
                </div>
                <button
                  onClick={sendToWhatsApp}
                  className="w-full py-3 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 text-white"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.388 2.016 13.91 1.01 11.28 1.01c-5.436 0-9.86 4.37-9.864 9.8.001 1.73.488 3.42 1.413 4.904l-.994 3.633 3.742-.977zm11.567-5.64c-.29-.145-1.716-.847-1.978-.942-.262-.096-.453-.145-.642.145-.19.29-.738.942-.905 1.134-.167.19-.333.213-.623.068-.29-.145-1.223-.45-2.33-1.439-.86-.767-1.44-1.716-1.608-2.007-.168-.29-.018-.447.127-.591.13-.13.29-.338.436-.508.145-.17.193-.29.29-.483.097-.19.048-.36-.024-.508-.072-.145-.642-1.547-.88-2.124-.23-.557-.464-.48-.642-.49-.166-.01-.357-.01-.548-.01-.19 0-.501.071-.762.357-.262.29-.998.977-.998 2.383 0 1.406 1.022 2.763 1.165 2.956.143.193 2.01 3.067 4.87 4.305.681.295 1.212.47 1.628.602.684.218 1.306.187 1.799.114.549-.081 1.716-.701 1.957-1.378.24-.677.24-1.258.17-1.378-.07-.12-.262-.19-.553-.336z"/>
                  </svg>
                  <span>Confirm on WhatsApp</span>
                </button>
              </div>

              <button
                onClick={closeSuccessModal}
                className="text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest block mx-auto pt-2"
              >
                Close Window
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
