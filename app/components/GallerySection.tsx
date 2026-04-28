"use client";

import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react'; 

// Images from public folder
const PMSURYAGHAR = "/PMSuryaGhar.avif";
const solarRoof = "/SolarInFarm.avif";
const smartProgram = "/SmartProgram.avif";
const antina = "/Antina.avif";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ✅ Fix: Type definition explicitly stating 'img' is a string
type Slide = {
    id: number;
    title: string;
    subtitle: string;
    img: string; 
    desc: string;
};

const GallerySection = () => {
    const component = useRef<HTMLDivElement>(null);
    const slider = useRef<HTMLDivElement>(null);
    
    const router = useRouter();

    useGSAP(() => {
        if (typeof window === 'undefined' || !slider.current) return;
        
        const panels = gsap.utils.toArray<HTMLElement>(".gallery-panel");
        const isMobile = window.innerWidth < 768;

        // Ensure all panels take up the correct width before animating
        gsap.set(panels, { width: "100vw" });

        gsap.to(panels, {
            xPercent: -100 * (panels.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: slider.current,
                pin: true,
                scrub: 1, // Smooth scrubbing
                snap: {
                    snapTo: 1 / (panels.length - 1),
                    duration: { min: 0.2, max: 0.5 }, // Snapping settings
                    ease: "power1.inOut"
                },
                // Adjust scroll distance for desktop vs mobile
                end: () => "+=" + (slider.current!.offsetWidth * (isMobile ? 0.8 : 0.6)), 
            }
        });

    }, { scope: component });

    const handleNavigation = () => {
        router.push('/awarenesscampaign');
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        setTimeout(() => {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }, 10);
    };

    // ✅ Array explicitly typed
    const slides: Slide[] = [
        {
            id: 1,
            title: "PM SURYA GHAR",
            subtitle: "Residential Rooftop",
            img: PMSURYAGHAR, 
            desc: "Muft Bijli Yojana. Subsidy up to ₹78,000 for residential households. Target: 1 Crore homes."
        },
        {
            id: 2,
            title: "KUSUM SCHEME",
            subtitle: "Solar for Farmers",
            img: solarRoof, 
            desc: "Diesel-free irrigation. Up to 90% subsidy for standalone solar pumps. Income from surplus power."
        },
        {
            id: 3,
            title: "SMART PROGRAM",
            subtitle: "Community Solar",
            img: smartProgram,
            desc: "Strengthening rural energy security. Focused on BPL and economically weaker sections."
        },
        {
            id: 4,
            title: "OPEN ACCESS",
            subtitle: "Industrial Green Energy",
            img: antina, 
            desc: "For Industries >100 kW. 100% Renewable sourcing to reduce carbon footprint and energy costs."
        }
    ];

    return (
        <div ref={component} className="bg-white text-white overflow-hidden">

            <div className="py-12 md:py-20 px-4 md:px-10 text-center bg-white relative z-10">
              <p className="text-[#C80000]/70 uppercase tracking-widest text-xs md:text-sm mb-2 font-bold">
                Government Initiatives
              </p>

              <h2 className="text-[#C80000] text-3xl md:text-5xl font-black uppercase tracking-tighter">
                Key Solar Schemes
              </h2>
            </div>

            <div ref={slider} className="flex flex-nowrap w-[400vw] h-[100dvh] relative">

                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className="gallery-panel w-screen h-full flex-none flex items-center justify-center relative border-r border-gray-100 bg-white"
                    >
                        {/* Background Image Container */}
                        <div className="absolute inset-0 z-0 bg-black">
                            <img
                                /* ✅ Fix: Since we know it's a string, we just pass slide.img directly */
                                src={slide.img}
                                alt={slide.title}
                                className="w-full h-full object-cover opacity-60 transition-transform duration-1000 hover:scale-105"
                                loading="eager"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
                        </div>

                        {/* Content Container */}
                        <div className="relative z-10 max-w-4xl px-6 md:px-10 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 mt-10 md:mt-0 w-full">
                            
                            {/* Background number */}
                            <div className="text-[25vw] md:text-[15rem] font-black text-white/5 absolute top-10 left-1/2 -translate-x-1/2 md:-top-32 md:left-0 md:translate-x-0 select-none z-0 pointer-events-none leading-none">
                                0{index + 1}
                            </div>

                            <div className="flex flex-col relative z-10 text-center md:text-left w-full mt-10 md:mt-0">
                                <span className="text-white font-mono tracking-widest mb-3 md:mb-5 font-bold text-xs md:text-sm bg-[#C80000] px-4 py-1.5 w-max mx-auto md:mx-0 rounded-sm shadow-md">
                                    {slide.subtitle}
                                </span>
                                
                                <h3 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] mb-4 md:mb-6 tracking-tighter drop-shadow-xl text-white">
                                    {slide.title}
                                </h3>
                                
                                <p className="text-sm sm:text-base md:text-xl lg:text-2xl font-medium text-white/90 max-w-md mx-auto md:mx-0 leading-snug">
                                    {slide.desc}
                                </p>
                                
                                <button 
                                    onClick={handleNavigation}
                                    className="mt-8 md:mt-10 px-8 py-3 md:px-10 md:py-4 bg-[#C80000] text-white text-xs md:text-sm tracking-widest uppercase font-black hover:bg-white hover:text-[#C80000] transition-colors duration-300 w-max mx-auto md:mx-0 border border-[#C80000] shadow-lg active:scale-95"
                                >
                                    Check Eligibility
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
};

export default GallerySection;