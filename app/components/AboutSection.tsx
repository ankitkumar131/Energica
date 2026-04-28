"use client";

import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react'; 
import { motion } from 'framer-motion';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AboutSection = () => {
  const container = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 1. Background Glow Animation
    if (glowRef.current) {
        gsap.to(glowRef.current, {
            scale: 1.2,
            opacity: 0.3,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: container.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    // 2. Main Title Slide Up
    tl.fromTo(".main-title", 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power4.out" }
    );

    // 3. Grid Items Fade In
    tl.fromTo(".grid-item", 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }, 
        "-=0.5"
    );

    // 4. Button Fade In
    tl.fromTo(".cta-button", 
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 
        "-=0.5"
    );

  }, { scope: container });

  return (
    <div ref={container} className="bg-white min-h-[90vh] flex flex-col items-center justify-center px-4 sm:px-8 md:px-12 lg:px-20 py-16 md:py-24 relative overflow-hidden">

      {/* Decorative Light Glow */}
      <div
        ref={glowRef}
        className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-[#C80000]/5 rounded-full blur-3xl pointer-events-none"
      ></div>

      <div className="max-w-7xl z-10 relative text-center mx-auto w-full">
        
        {/* TOP SUBTITLE */}
        <span className="main-title text-[#C80000] font-mono tracking-[0.2em] md:tracking-[0.3em] text-[10px] sm:text-xs md:text-sm uppercase mb-4 md:mb-6 block font-bold">
          THE ENERGICA STORY
        </span>

        {/* HUGE MAIN TITLE - Responsive Text Sizes */}
        <h2 className="main-title text-[13vw] sm:text-[10vw] md:text-[100px] lg:text-[120px] font-black uppercase tracking-tighter leading-[0.85] mb-16 md:mb-24 font-montserrat-black flex flex-col items-center">
          <span className="text-[#C80000]">A FOUNDATION</span>
          <span className="flex items-baseline gap-2 md:gap-4">
            <span className="text-[#C80000]">OF</span>
            <span className="text-[#C80000]/30">INTEGRITY.</span>
          </span>
        </h2>

        {/* TWO COLUMN CARDS - Responsive Grid & Padding */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-12 text-left mb-16 md:mb-20">

          {/* CARD 1: OUR COMPANY */}
          <div className="grid-item group relative rounded-2xl overflow-hidden transition-all duration-500 min-h-[300px] sm:min-h-[320px] md:min-h-[380px] lg:min-h-[400px] flex flex-col cursor-pointer bg-white border border-gray-100/50 shadow-sm hover:shadow-xl">
            
            {/* Top Faint Red Line */}
            <div className="absolute top-0 left-6 right-6 md:left-8 md:right-8 h-[1px] bg-[#C80000]/20 group-hover:opacity-0 transition-opacity duration-300 z-20"></div>

            {/* ✅ FIX: Hover Background Image - Now visible by default with opacity-30 and grayscale */}
            <img 
              src="/solar.avif" 
              alt="Our Company Background" 
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out scale-100 group-hover:scale-110 z-0" 
            />
            
            {/* Dark/Red Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#C80000]/90 to-black/80 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out z-10"></div>

            {/* Content Container - Responsive Padding */}
            <div className="relative z-20 p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center h-full">
              <h3 className="text-2xl sm:text-3xl md:text-[32px] font-black uppercase text-[#C80000] group-hover:text-white mb-4 transition-colors duration-500 flex items-center gap-3 font-montserrat-black">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#C80000] group-hover:bg-[#22c55e] transition-colors duration-500"></span>
                OUR COMPANY
              </h3>
              <p className="text-[#C80000] group-hover:text-white/95 font-medium text-sm sm:text-base md:text-[17px] leading-relaxed transition-colors duration-500">
                Energica Sustain Foundation, we believe in a client-centric approach, focusing on understanding the unique needs and goals of each project. Our team combines industry knowledge with innovative thinking.
              </p>
              {/* Mobile Interaction Hint */}
              <span className="block md:hidden text-[10px] text-[#C80000]/60 group-hover:text-white/60 font-mono mt-4 uppercase tracking-widest transition-colors duration-500">
                Tap to view
              </span>
            </div>
          </div>

          {/* CARD 2: WHAT WE DO */}
          <div className="grid-item group relative rounded-2xl overflow-hidden transition-all duration-500 min-h-[300px] sm:min-h-[320px] md:min-h-[380px] lg:min-h-[400px] flex flex-col cursor-pointer bg-white border border-gray-100/50 shadow-sm hover:shadow-xl">
            
            {/* Top Faint Red Line */}
            <div className="absolute top-0 left-6 right-6 md:left-8 md:right-8 h-[1px] bg-[#C80000]/20 group-hover:opacity-0 transition-opacity duration-300 z-20"></div>

            {/* ✅ FIX: Hover Background Image - Now visible by default with opacity-30 and grayscale */}
            <img 
              src="/PowerConnection.avif" 
              alt="What We Do Background" 
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out scale-100 group-hover:scale-110 z-0" 
            />
            
            {/* Dark/Red Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#C80000]/90 to-black/80 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out z-10"></div>

            {/* Content Container - Responsive Padding */}
            <div className="relative z-20 p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center h-full">
              <h3 className="text-2xl sm:text-3xl md:text-[32px] font-black uppercase text-[#C80000] group-hover:text-white mb-4 transition-colors duration-500 flex items-center gap-3 font-montserrat-black">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#C80000] group-hover:bg-[#22c55e] transition-colors duration-500"></span>
                WHAT WE DO
              </h3>
              <p className="text-[#C80000] group-hover:text-white/95 font-medium text-sm sm:text-base md:text-[17px] leading-relaxed transition-colors duration-500">
                We assess the technical aspects of projects to ensure they meet investment criteria. We evaluate feasibility, performance risks, and compliance with standards, providing critical insights for financing decisions.
              </p>
               {/* Mobile Interaction Hint */}
               <span className="block md:hidden text-[10px] text-[#C80000]/60 group-hover:text-white/60 font-mono mt-4 uppercase tracking-widest transition-colors duration-500">
                Tap to view
              </span>
            </div>
          </div>

        </div>

        {/* --- BUTTON --- */}
        <div className="cta-button flex justify-center">
          <Link 
            href="/about" 
            className="group relative overflow-hidden rounded-full border-2 border-[#C80000] px-8 sm:px-10 py-3 sm:py-4 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:bg-[#C80000]"
          >
            <span className="inline-block text-[#C80000] transition-transform duration-300 group-hover:-translate-y-[150%]">
              Get to know us
            </span>
            <span className="absolute left-0 top-0 flex h-full w-full items-center justify-center text-white translate-y-[150%] transition-transform duration-300 group-hover:translate-y-0">
              About Us ↗
            </span>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default AboutSection;