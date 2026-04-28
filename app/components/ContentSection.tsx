"use client";

import React, { forwardRef, useRef, useState } from 'react';
import { StaticImageData } from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react'; 

// Images from public folder
const PowerConnection = "/PowerConnection.avif";
const advise = "/DistressedSolar.webp";
const land = "/land.avif";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ✅ Updated data array with your new Training Campaigns content
const data = [
  {
    id: "01",
    title: "Core Technology",
    short: "Grid-Tied System & Off-Grid System",
    desc: "Grid-Tied System: Seamlessly connects to the utility grid for net metering benefits. Off-Grid System: Independent power generation with battery storage for remote locations.",
    img: advise
  },
  {
    id: "02",
    title: "New Technology",
    short: "Hybrid Inverters, Microinverters & Lithium-ion Batteries",
    desc: "Hybrid Inverters: Smartly manages solar, battery, and grid power simultaneously. Microinverters: Panel-level optimization for maximum efficiency and safety. Lithium-ion Batteries: High-density, long-lasting energy storage solutions.",
    img: PowerConnection
  },
  {
    id: "03",
    title: "Capacity Building",
    short: "Sustainability, Administration & Accounting",
    desc: "Sustainability: Training on long-term environmental and energy viability. Administration: Management skills for renewable energy project oversight. Accounting: Financial planning and ROI analysis for solar investments.",
    img: land
  }
];

const ContentSection = forwardRef<HTMLDivElement, {}>((props, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  
  // ✅ Refs for safe GSAP targeting
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const arrowRefs = useRef<(HTMLSpanElement | null)[]>([]);
  
  const [cursorImg, setCursorImg] = useState<string | StaticImageData>(data[0].img);
  const [activeId, setActiveId] = useState<string | null>(null);

  // ✅ Replaced useLayoutEffect with useGSAP for Next.js safety
  useGSAP(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    
    // 1. Header Animation
    gsap.from(".section-header-title", {
      y: 30, opacity: 0, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: containerRef.current, start: "top 80%" }
    });

    // 2. Initial Fade In for items
    if (itemRefs.current.length > 0) {
        gsap.from(itemRefs.current, {
            y: 50, opacity: 0, duration: 1, stagger: 0.1,
            scrollTrigger: { trigger: containerRef.current, start: "top 75%" }
        });
    }

    // 3. Mouse Follower
    if (isDesktop && cursorRef.current && containerRef.current) {
      gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50 });
      const xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.3, ease: "power3" });
      const yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.3, ease: "power3" });

      const moveCursor = (e: MouseEvent) => {
        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          xTo(e.clientX - rect.left);
          yTo(e.clientY - rect.top);
        }
      };

      const containerEl = containerRef.current;
      containerEl.addEventListener("mousemove", moveCursor);
      return () => { containerEl.removeEventListener("mousemove", moveCursor); };
    }
  }, { scope: containerRef });

  // ✅ Hover handlers using precise refs
  const handleMouseEnter = (img: string | StaticImageData, idx: number) => {
    if (typeof window !== 'undefined' && window.innerWidth > 768) {
      setCursorImg(img);
      setActiveId(idx.toString()); 
      
      if (cursorRef.current) {
          gsap.to(cursorRef.current, { scale: 1, opacity: 1, duration: 0.3 });
      }
      if (titleRefs.current[idx]) {
          gsap.to(titleRefs.current[idx], { x: 20, duration: 0.3 });
      }
      if (arrowRefs.current[idx]) {
          gsap.to(arrowRefs.current[idx], { opacity: 1, x: 0, duration: 0.3 });
      }
    }
  };

  const handleMouseLeave = (idx: number) => {
    if (typeof window !== 'undefined' && window.innerWidth > 768) {
      setActiveId(null);
      
      if (cursorRef.current) {
          gsap.to(cursorRef.current, { scale: 0, opacity: 0, duration: 0.3 });
      }
      if (titleRefs.current[idx]) {
          gsap.to(titleRefs.current[idx], { x: 0, duration: 0.3 });
      }
      if (arrowRefs.current[idx]) {
          gsap.to(arrowRefs.current[idx], { opacity: 0, x: -20, duration: 0.3 });
      }
    }
  };

  return (
    <div ref={ref} className="bg-white text-gray-800 min-h-screen relative py-12 md:py-20 overflow-hidden md:cursor-none">
      
      {/* FLOATING CURSOR IMAGE */}
      <div 
        ref={cursorRef}
        className="hidden md:block absolute top-0 left-0 w-[280px] h-[180px] pointer-events-none z-50 rounded-xl overflow-hidden opacity-0 scale-0 shadow-2xl border-2 border-white/50"
      >
        <img src={typeof cursorImg === 'string' ? cursorImg : cursorImg.src} alt="Preview" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gray-900/10"></div>
      </div>

      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 relative">
        
        {/* HEADER */}
        <div className="mb-12 md:mb-20 border-b border-gray-100 pb-6 md:pb-10 relative z-20">
            <span className="text-[#C80000] font-mono tracking-widest text-[10px] md:text-sm uppercase font-bold block mb-2 md:mb-4">
                Expertise & Knowledge
            </span>
            <h2 className="section-header-title text-[10vw] md:text-[85px] font-black uppercase tracking-tighter leading-none whitespace-nowrap overflow-hidden font-montserrat-black">
                <span className="text-[#C80000]">TRAINING</span> <span className="text-gray-300">CAMPAIGNS</span>
            </h2>
        </div>

        {/* LIST */}
        <div className="flex flex-col relative z-20">
            {data.map((item, idx) => (
                <div 
                    key={idx}
                    ref={(el) => { itemRefs.current[idx] = el; }}
                    className={`group relative border-b border-gray-100 py-6 md:py-12 transition-colors duration-300
                      ${activeId === idx.toString() ? 'bg-gray-50/50' : 'bg-transparent'} cursor-pointer`}
                    onMouseEnter={() => handleMouseEnter(item.img, idx)}
                    onMouseLeave={() => handleMouseLeave(idx)}
                    onClick={() => setActiveId(activeId === idx.toString() ? null : idx.toString())}
                >
                    <div className="flex flex-col md:flex-row items-start md:items-baseline justify-between gap-4 md:gap-6 relative z-30 pointer-events-none">
                        
                        <div className="flex items-baseline gap-4 md:gap-8 md:w-1/2 w-full">
                            <span className={`font-mono text-lg md:text-xl transition-colors ${activeId === idx.toString() ? 'text-[#C80000]' : 'text-gray-300'}`}>
                                /{item.id}
                            </span>
                            <h3 
                                ref={(el) => { titleRefs.current[idx] = el; }}
                                className={`title text-2xl sm:text-3xl md:text-5xl font-black uppercase transition-all duration-300 
                              ${activeId === idx.toString() ? 'text-[#C80000]' : 'text-gray-600'}`}
                            >
                                {item.title}
                            </h3>
                        </div>

                        <div className="flex items-center gap-4 md:w-1/2 justify-between w-full pl-10 md:pl-0">
                            <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-400 font-bold max-w-[250px] leading-relaxed">
                                {item.short}
                            </span>
                            <span 
                                ref={(el) => { arrowRefs.current[idx] = el; }}
                                className={`arrow text-[#C80000] text-2xl md:text-3xl transition-all ${activeId === idx.toString() ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                            >
                                ↗
                            </span>
                        </div>
                    </div>

                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeId === idx.toString() ? 'max-h-[300px] opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                        <div className="pl-0 md:pl-[120px] max-w-2xl">
                            <p className="text-sm md:text-lg text-gray-500 leading-relaxed font-medium">
                                {item.desc}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
});

ContentSection.displayName = 'ContentSection';

export default ContentSection;