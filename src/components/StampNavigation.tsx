"use client";

import { motion } from "framer-motion";
import {
  Landmark,
  Calendar,
  Mail,
  Leaf,
} from "lucide-react";

const navItems = [
  {
    icon: Landmark,
    title: "WEDDING DETAILS",
    subtitle: "Ceremony & Important Info",
    target: "wedding-details",
  },
  {
    icon: Calendar,
    title: "RECEPTION",
    subtitle: "Venue, Calendar & Location",
    target: "reception",
  },
  {
    icon: Mail,
    title: "RSVP",
    subtitle: "Kindly Confirm Your Presence",
    target: "rsvp",
  },
  {
    icon: Leaf,
    title: "THANK YOU",
    subtitle: "With Love & Gratitude",
    target: "thank-you",
  },
];

export default function StampNavigation() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="menu" className="min-h-screen flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Elegant Side Borders using SVG */}
      <div className="absolute left-0 top-0 bottom-0 w-24 pointer-events-none opacity-20">
        <svg className="w-full h-full text-[#E8CF9A]" preserveAspectRatio="none" viewBox="0 0 100 1000">
          <path d="M 0 0 Q 80 100, 30 200 T 50 400 T 20 600 T 60 800 T 0 1000" fill="none" stroke="currentColor" strokeWidth="2" />
          {Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d={`M ${30 + (i%2)*20} ${i * 100 + 50} C ${60 + (i%2)*30} ${i * 100 + 30}, ${80 + (i%2)*20} ${i * 100 + 70}, ${30 + (i%2)*20} ${i * 100 + 50}`} fill="currentColor" />
          ))}
        </svg>
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-24 pointer-events-none opacity-20 scale-x-[-1]">
        <svg className="w-full h-full text-[#E8CF9A]" preserveAspectRatio="none" viewBox="0 0 100 1000">
          <path d="M 0 0 Q 80 100, 30 200 T 50 400 T 20 600 T 60 800 T 0 1000" fill="none" stroke="currentColor" strokeWidth="2" />
          {Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d={`M ${30 + (i%2)*20} ${i * 100 + 50} C ${60 + (i%2)*30} ${i * 100 + 30}, ${80 + (i%2)*20} ${i * 100 + 70}, ${30 + (i%2)*20} ${i * 100 + 50}`} fill="currentColor" />
          ))}
        </svg>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[360px]"
      >
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2>
            <img
              src="/bg-envelope.webp"
              alt="Our Wedding Journey"
              className="w-[190px] mx-auto drop-shadow-2xl"
            />
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#E8CF9A]/80" />
            <div className="w-2 h-2 rotate-45 border border-[#E8CF9A] bg-[#E8CF9A]/20" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#E8CF9A]/80" />
          </div>
        </div>

        {/* Navigation Buttons Stack */}
        <div className="space-y-4">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.target}
                initial={{ opacity: 0, x: -40, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.12,
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
                whileHover={{ scale: 1.03, y: -2, boxShadow: "0 8px 30px rgba(61, 8, 20, 0.25)" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo(item.target)}
                className="w-full relative bg-[#FCF6E8] border-2 border-[#7A1B2E] p-1.5 shadow-lg block hover:bg-[#F3E6CC] transition-colors ripple-effect"
                aria-label={`Go to ${item.title}`}
              >
                {/* Inner Border with Dots */}
                <div className="absolute inset-[4px] border border-[#7A1B2E]/60 pointer-events-none" />
                
                {/* Corner Dots (placed explicitly over the inner border corners) */}
                <div className="absolute top-1 left-1 w-1 h-1 rounded-full border border-[#7A1B2E] bg-[#FCF6E8]" />
                <div className="absolute top-1 right-1 w-1 h-1 rounded-full border border-[#7A1B2E] bg-[#FCF6E8]" />
                <div className="absolute bottom-1 left-1 w-1 h-1 rounded-full border border-[#7A1B2E] bg-[#FCF6E8]" />
                <div className="absolute bottom-1 right-1 w-1 h-1 rounded-full border border-[#7A1B2E] bg-[#FCF6E8]" />

                <div className="flex w-full relative z-10 py-3 px-2 items-center">
                  {/* Icon Section */}
                  <motion.div
                    className="w-[60px] flex items-center justify-center text-[#7A1B2E]"
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon size={30} strokeWidth={1.5} />
                  </motion.div>
                  
                  {/* Vertical Divider */}
                  <div className="w-[1px] h-[40px] bg-[#7A1B2E]/40 mx-2" />
                  
                  {/* Text Section */}
                  <div className="text-left flex-1 pl-4">
                    <h3 className="font-title text-[15px] text-[#3D0814] tracking-widest uppercase font-bold leading-tight">
                      {item.title}
                    </h3>
                    <p className="font-body text-[13.5px] text-[#3A1A1E] mt-0.5 tracking-wide">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
