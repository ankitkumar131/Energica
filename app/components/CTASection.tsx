"use client";

import React, { useRef } from "react";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react'; 
import { useRouter } from 'next/navigation'; // ✅ Ye import add kiya

const ContactBg = "/footer.jpeg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CTASection = () => {
    const container = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const router = useRouter(); // ✅ Router initialize kiya

    useGSAP(() => {
        gsap.from(textRef.current, {
            y: 80, 
            opacity: 0, 
            duration: 1.2, 
            ease: "power4.out",
            scrollTrigger: { 
                trigger: container.current, 
                start: "top 75%" 
            }
        });

        let mm = gsap.matchMedia();
        
        mm.add("(min-width: 768px)", () => {
            const btn = buttonRef.current;
            if (!btn) return;

            const moveBtn = (e: MouseEvent) => {
                const rect = btn.getBoundingClientRect();
                gsap.to(btn, { 
                    x: (e.clientX - rect.left - rect.width / 2) * 0.3, 
                    y: (e.clientY - rect.top - rect.height / 2) * 0.3, 
                    duration: 0.3,
                    ease: "power2.out"
                });
            };
            
            const leaveBtn = () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
            
            btn.addEventListener('mousemove', moveBtn); 
            btn.addEventListener('mouseleave', leaveBtn);
            
            return () => { 
                btn.removeEventListener('mousemove', moveBtn); 
                btn.removeEventListener('mouseleave', leaveBtn); 
            };
        });

    }, { scope: container });

    return (
        <div ref={container} className="relative w-full h-[70vh] bg-black text-white flex flex-col items-center justify-center overflow-hidden">
            
            {/* BACKGROUND IMAGE WITH OVERLAY */}
            <div className="absolute inset-0 z-0">
                <div 
                    className="w-full h-full object-cover" 
                    style={{ backgroundImage: `url(${ContactBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                />
                <div className="absolute inset-0 bg-black/70"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 md:px-6 w-full max-w-5xl mx-auto">
                <p className="text-[#C80000] tracking-[0.3em] md:tracking-[0.5em] text-[10px] md:text-sm uppercase mb-6 font-bold bg-white/10 py-2 px-4 md:px-6 rounded-full w-fit mx-auto border border-[#C80000]/30 backdrop-blur-sm">
                    Partner With Us
                </p>

                <h2 ref={textRef} className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter mb-10 md:mb-12 leading-[1.1]">
                    Start Your <br className="hidden md:block" /> <span className="text-white text-stroke block md:inline mt-2 md:mt-0">Solar Journey</span>
                </h2>

                <button 
                    ref={buttonRef} 
                    // ✅ onClick change kar diya taaki Consultation page par jaye
                    onClick={() => router.push('/consultation')} 
                    className="group relative px-10 md:px-12 py-4 md:py-5 bg-[#C80000] text-white rounded-full overflow-hidden transition-transform hover:scale-105 shadow-2xl border border-[#C80000] active:scale-95"
                >
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.19,1,0.22,1]"></div>
                    
                    <span className="relative z-10 font-bold tracking-widest uppercase text-xs md:text-sm group-hover:text-[#C80000] transition-colors duration-300 flex items-center justify-center gap-2">
                        Explore Consultation <span className="text-lg leading-none hidden md:inline">↗</span>
                    </span>
                </button>
                
                <p className="mt-8 md:mt-10 text-xs md:text-sm text-gray-400 tracking-[0.1em] md:tracking-widest uppercase font-semibold">
                    Call us: <a href="tel:+917770011558" className="hover:text-white transition-colors duration-300">+91 77700 11558</a>
                </p>
            </div>
        </div>
    );
};

export default CTASection;