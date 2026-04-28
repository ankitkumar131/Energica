"use client";

import React, { useRef } from "react";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react'; 
import Link from 'next/link'; // ✅ FIX: Added Next.js Link for smooth routing without reload
import ContentSection from "./ContentSection";

// Next.js public folder path (lighter asset for faster initial load)
const solar = "/SolarInFarm.avif"; 

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HeroSection = () => {
    const bg1 = useRef<HTMLDivElement>(null);
    const img_container = useRef<HTMLDivElement>(null);
    const container = useRef<HTMLDivElement>(null); 
    const text1 = useRef<HTMLHeadingElement>(null);
    const text2 = useRef<HTMLHeadingElement>(null);
    const img = useRef<HTMLImageElement>(null);
    const lastSectionRef = useRef<HTMLDivElement>(null);

    // Floating links refs
    const floatTL = useRef<HTMLDivElement>(null);
    const floatTR = useRef<HTMLDivElement>(null);
    const floatBL = useRef<HTMLDivElement>(null);
    const floatBR = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!bg1.current || !img_container.current || !container.current || !lastSectionRef.current) return;

        ScrollTrigger.create({
            trigger: bg1.current,
            pin: bg1.current,
            pinSpacing: false,
            start: "top top",
            endTrigger: lastSectionRef.current, 
            end: "bottom bottom",
        });

        gsap.set(container.current, { 
            marginTop: -(container.current?.offsetHeight || 0) 
        });

        let mm = gsap.matchMedia();

        mm.add({
            isDesktop: "(min-width: 768px)",
            isMobile: "(max-width: 767px)"
        }, (context) => {
            let { isMobile } = context.conditions as { isMobile: boolean };

            gsap.timeline({
                scrollTrigger: {
                    trigger: img_container.current,
                    pin: img_container.current,
                    scrub: 1,
                    start: "0% 0%",
                }
            })
            // Mobile pe kam zoom (1200px) taki design fate nahi, Desktop pe full (2200px)
            .to(img.current, { transform: `translateZ(${isMobile ? '1200px' : '2200px'})` }) 
            .to([text1.current, text2.current], { y: isMobile ? -150 : -300, opacity: 0 }, "<0.05") 
            .to([floatTL.current, floatTR.current, floatBL.current, floatBR.current], { y: -50, opacity: 0, stagger: 0.02 }, "<0.05")
            .fromTo(container.current, 
                { yPercent: 100, scaleY: 2 }, 
                { yPercent: 0, scaleY: 1 } 
            ); 
        });

    }, { scope: img_container });

    return (
        <div className="relative bg-white overflow-hidden">
            <div ref={bg1} className="bg-white absolute h-screen w-screen -z-10"></div>

            <section>
                <div ref={img_container} className="w-screen h-[100dvh] flex items-center justify-center overflow-hidden perspective" style={{ perspective: "1000px" }}>
                    
                    {/* === 4 FLOATING LINKS === */}
                    <div ref={floatTL} className="absolute top-[15%] md:top-[25%] left-[5%] md:left-[10%] z-30">
                        {/* ✅ FIX: Changed href="#schemes" to href="/awarenesscampaign" */}
                        <Link href="/awarenesscampaign" className="text-[#C80000] text-sm md:text-3xl font-black uppercase tracking-tighter hover:opacity-70 transition-opacity">
                            Government<br className="md:hidden" /> Schemes
                        </Link>
                    </div>
                    <div ref={floatTR} className="absolute top-[15%] md:top-[25%] right-[5%] md:right-[10%] z-30 text-right">
                        <Link href="/consultation" className="text-[#C80000] text-sm md:text-3xl font-black uppercase tracking-tighter hover:opacity-70 transition-opacity">
                            Consultation
                        </Link>
                    </div>
                    <div ref={floatBL} className="absolute bottom-[20%] md:bottom-[25%] left-[5%] md:left-[10%] z-30">
                        <Link href="/training" className="text-[#C80000] text-sm md:text-3xl font-black uppercase tracking-tighter hover:opacity-70 transition-opacity">
                            Training<br className="md:hidden" /> Campaigns
                        </Link>
                    </div>
                    <div ref={floatBR} className="absolute bottom-[20%] md:bottom-[25%] right-[5%] md:right-[10%] z-30 text-right">
                        <Link href="/contact" className="text-[#C80000] text-sm md:text-3xl font-black uppercase tracking-tighter hover:opacity-70 transition-opacity">
                            Contact Us
                        </Link>
                    </div>

                    {/* === ORIGINAL MASK DESIGN BY USER === */}
                    <div className="image-wrapper relative flex items-center justify-center">

                        <img 
                            ref={img} 
                            src={solar} 
                            className="masked-image brightness-100 contrast-110" 
                            alt="Solar Farm" 
                        />

                        <div className="absolute z-20 flex flex-col items-center justify-center text-center w-full px-4">

                            <h1 
                                ref={text1} 
                                className="text-[12vw] md:text-[120px] text-[#C80000] font-black leading-none drop-shadow-md flex items-center justify-center whitespace-nowrap uppercase tracking-tighter"
                                style={{ fontFamily: 'Inter, sans-serif' }}
                            >
                                ENERGICA
                            </h1>

                            <h2 
                                ref={text2} 
                                className="mt-2 md:mt-4 text-[2.5vw] md:text-[16px] font-bold tracking-[0.65em] text-[#0b0b0b] drop-shadow-sm uppercase"
                            >
                                SUSTAIN FOUNDATION
                            </h2>

                        </div>
                    </div>
                </div>

                <div ref={lastSectionRef} className="last bg-white">
                    <ContentSection ref={container} />
                </div>
            </section>
        </div>
    );
};

export default HeroSection;