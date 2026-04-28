"use client"; 

import React, { useEffect, useRef } from 'react'; 
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link'; 
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

const products = [
    "Grid tied",
    "Off grid",
    "Hybrid",
    "Micro",
    "Utility"
];

const subProducts = [
    "Hybrid inverters",
    "Microinverters",
    "Lithium-ion batteries",
    "Net metering advisory",
    "Solar scheme support",
    "C and I solar solutions"
];

const Footer = () => {
    const footerRef = useRef<HTMLDivElement>(null);
    const bigTextRef = useRef<HTMLHeadingElement>(null);
    const pathname = usePathname();

    useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.set(bigTextRef.current, { yPercent: -100 });

    gsap.to(bigTextRef.current, {
      yPercent: 0,
      ease: "none",
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top 70%",
        end: "bottom bottom",
        scrub: 1,
      }
    });

    ScrollTrigger.refresh(); // 🔥 VERY IMPORTANT

  }, footerRef);


        return () => ctx.revert();
    }, [pathname]);

    return (
        <footer ref={footerRef} className="bg-[#C80000] text-white pt-24 pb-0 border-t border-red-800 relative z-20 overflow-hidden flex flex-col justify-between min-h-[70vh]">
            
            <div className="px-6 md:px-12 max-w-360 mx-auto w-full relative z-20 mb-16">
                <div className="flex flex-col md:flex-row justify-between items-start gap-16">
                    
                    {/* LEFT SIDE: LOGO & DESC */}
                    <div className="md:w-1/3">
                        <div className="mb-8">
                            <img 
                                src="/loader.png" 
                                alt="Energica Sustain Foundation - Solar and Renewable Energy Solutions" 
                                title="Energica Sustain Foundation" 
                                className="h-28 w-auto object-contain brightness-0 invert" 
                            />
                        </div>
                        <p className="text-red-100 text-lg leading-relaxed max-w-md">
                            Bridging the gap between technical feasibility and financial viability. We assess renewable projects to ensure investments are sound, compliant, and optimized for success.
                        </p>
                    </div>

                    {/* RIGHT SIDE: COLUMNS */}
                    <div className="flex flex-wrap gap-12 md:gap-16 w-full md:w-auto mt-10 md:mt-0">
                        <div className="flex flex-col gap-5">
                            <h4 className="uppercase tracking-widest text-sm font-bold text-white/70 mb-2">Company</h4>
                            <Link href="/about" className="hover:text-black text-white text-xl transition-colors">About Us</Link>
                            <Link href="/contact" className="hover:text-black text-white text-xl transition-colors">Contact</Link>
                        </div>

                        <div className="flex flex-col gap-3 max-w-[220px]">
                            <h4 className="uppercase tracking-widest text-sm font-bold text-white/70 mb-2">Products</h4>
                            {products.map((item) => (
                                <span key={item} className="text-white text-base md:text-lg leading-tight">
                                    {item}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-col gap-3 max-w-[260px]">
                            <h4 className="uppercase tracking-widest text-sm font-bold text-white/70 mb-2">Sub Products</h4>
                            {subProducts.map((item) => (
                                <span key={item} className="text-white text-base md:text-lg leading-tight">
                                    {item}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-col gap-5">
                            <h4 className="uppercase tracking-widest text-sm font-bold text-white/70 mb-2">Socials</h4>
                            <a href="https://www.linkedin.com/in/solar-bni-91b6702b8/" className="hover:text-black text-white text-xl transition-colors" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                            <a href="https://www.instagram.com/solar.bni/?next=%2F&hl=en" className="hover:text-black text-white text-xl transition-colors" target="_blank" rel="noopener noreferrer">Instagram</a>
                            <a href="https://www.facebook.com/profile.php?id=61573266226438" className="hover:text-black text-white text-xl transition-colors" target="_blank" rel="noopener noreferrer">Facebook</a>
                        </div>

                        <div className="flex flex-col gap-5">
                            <h4 className="uppercase tracking-widest text-sm font-bold text-white/70 mb-2">Legal</h4>
                            {/* ✅ Teeno Legal Links Yahan Hain */}
                            <Link href="/privacy" className="hover:text-black text-white text-xl transition-colors">Privacy Policy</Link>
                            <Link href="/terms" className="hover:text-black text-white text-xl transition-colors">Terms & Conditions</Link>
                            <Link href="/disclaimer" className="hover:text-black text-white text-xl transition-colors">Disclaimer</Link>
                        </div>

                        <div className="flex flex-col gap-5">
                            <h4 className="uppercase tracking-widest text-sm font-bold text-white/70 mb-2">Credits</h4>
                            <a href="https://dwinnovation.in" className="hover:text-black text-white text-xl transition-colors" target="_blank" rel="noopener noreferrer">DW Innovation</a>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- THE BIG TITLE REVEAL --- */}
            <div className="w-full border-t border-dashed border-red-400/30 overflow-hidden relative mt-auto bg-[#C80000]">
                 <div className="w-full overflow-hidden flex items-center justify-center">
                    <h1 
                        ref={bigTextRef}
                        className="text-[18.5vw] font-black leading-none text-white text-center select-none tracking-tighter w-full whitespace-nowrap inline-block translate-y-2"
                    >
                        ENERGICA
                    </h1>
                 </div>
            </div>

        </footer>
    );
};

export default Footer;