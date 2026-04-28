"use client";

import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react'; 

// Local Images (Ensure these exist in your public folder)
const advise = "/DistressedSolar.webp";
const PowerConnection = "/PowerConnection.avif";
const land = "/land.avif";
const contracts = "/contracts.avif";

gsap.registerPlugin(ScrollTrigger, useGSAP); 

// Exact Data from ADVISORY SERVICES Screenshot
const advisoryData = [
  {
    id: "01",
    title: "Distressed Assets",
    short: "Revival Strategies",
    desc: "Feasibility studies for reconstructing distressed assets. We assess market conditions, technical status, and financial viability to calculate ROI and minimize risks.",
    img: advise
  },
  {
    id: "02",
    title: "Infra Development",
    short: "Design & Execution",
    desc: "End-to-end execution from site selection to commissioning. We handle permits, construction, and technology installation for seamless renewable energy integration.",
    img: PowerConnection
  },
  {
    id: "03",
    title: "Land Procurement",
    short: "Site Selection",
    desc: "Strategic land acquisition near substations to minimize transmission costs. We ensure regulatory compliance and handle environmental impact assessments.",
    img: land
  },
  {
    id: "04",
    title: "Energy Contracts",
    short: "Drafting & Advisory",
    desc: "Expert drafting of CapEx and OpEx proposals. Our third-party consultation ensures thorough evaluation to optimize financial and operational decisions.",
    img: contracts
  }
];

const TechSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    // 1. Header Animation
    if (headerRef.current) {
        gsap.from(headerRef.current, {
            y: 30, opacity: 0, duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: containerRef.current, start: "top 80%" }
        });
    }

    // 2. Stepped Cards Scroll Animation (Fades in as you scroll down)
    cardsRef.current.forEach((card) => {
        if (card) {
            gsap.fromTo(card, 
                { y: 100, opacity: 0 },
                {
                    y: 0, 
                    opacity: 1, 
                    duration: 1, 
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%", 
                        toggleActions: "play none none reverse" 
                    }
                }
            );
        }
    });

  }, { scope: containerRef }); 

  return (
    <div ref={containerRef} className="bg-white text-gray-800 min-h-screen relative py-12 md:py-24 overflow-hidden">
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative h-full w-full">
        
        {/* HEADER SECTION (Advisory Services) */}
        <div ref={headerRef} className="mb-16 md:mb-24 flex flex-col items-center justify-center text-center">
            <span className="text-gray-400 font-mono tracking-[0.3em] text-[8px] md:text-[10px] uppercase font-bold mb-2">
                OUR EXPERTISE
            </span>
            <h2 className="text-[10vw] md:text-[50px] font-black uppercase tracking-tighter leading-none font-montserrat-black">
                <span className="text-[#C80000]">ADVISORY</span> <span className="text-[#3B4B5A]">SERVICES</span>
            </h2>
        </div>

        {/* ZIG-ZAG STEPPED CARDS LIST */}
        <div className="flex flex-col gap-12 md:gap-16 w-full relative">
            
            {advisoryData.map((item, idx) => {
                // Alternating logic: Even index (0,2) aligns Left, Odd index (1,3) aligns Right
                const isEven = idx % 2 === 0;
                
                return (
                    <div 
                        key={idx}
                        ref={(el) => { cardsRef.current[idx] = el; }} 
                        className={`w-full flex ${isEven ? 'justify-start md:ml-12' : 'justify-end md:mr-12'} transition-transform hover:scale-[1.02] duration-500`}
                    >
                        {/* Individual Image Card */}
                        <div className="relative w-full max-w-[450px] h-[300px] md:h-[350px] rounded-md overflow-hidden shadow-xl group cursor-pointer">
                            
                            {/* Background Image */}
                            <img 
                                src={item.img} 
                                alt={item.title} 
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                            />
                            
                            {/* White Gradient Overlay (Helps text visibility) */}
                            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent opacity-95"></div>

                            {/* Text Content */}
                            <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex flex-col items-start justify-end">
                                
                                <span className="text-[#C80000] font-mono text-[8px] md:text-[10px] tracking-widest font-bold uppercase mb-1">
                                    SECTION {item.id}
                                </span>
                                
                                <h3 className="text-[#3B4B5A] text-xl md:text-2xl font-black uppercase tracking-tight mb-2 font-montserrat-black">
                                    {item.title}
                                </h3>

                                <div className="w-8 h-[2px] bg-[#C80000] mb-4 transition-all duration-300 group-hover:w-16"></div>

                                {/* Hover Reveal Description */}
                                <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-[150px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
                                    <p className="text-[#C80000] font-bold text-xs md:text-sm mb-1">{item.short}</p>
                                    <p className="text-gray-600 text-xs md:text-sm leading-relaxed font-medium">
                                        {item.desc}
                                    </p>
                                </div>
                                
                            </div>
                        </div>
                    </div>
                );
            })}

        </div>
      </div>
    </div>
  );
};

export default TechSection;