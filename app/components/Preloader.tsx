"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const container = useRef<HTMLDivElement>(null);
  
  // Track karne ke liye ki kya ye first visit hai ya nahi
  const [isFirstVisit, setIsFirstVisit] = useState<boolean | null>(null);

  useEffect(() => {
    // Check agar user pehle se website par aa chuka hai is session mein
    const hasVisited = sessionStorage.getItem("hasVisited");
    
    if (hasVisited) {
      setIsFirstVisit(false);
      onComplete(); // Loader bypass karke direct website dikhao
    } else {
      setIsFirstVisit(true);
    }
  }, [onComplete]);

  useEffect(() => {
    // Agar animation nahi chalani hai, toh GSAP load hi mat karo
    if (isFirstVisit === null || isFirstVisit === false) return;

    const htmlLoader = document.getElementById("preloader-init");
    if (htmlLoader) htmlLoader.remove();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // FAST AND SMOOTH EXIT
      tl.to(container.current, {
        yPercent: -100,
        duration: 1.2, // Thoda fast kiya (1.5s se 1.2s)
        ease: "expo.inOut", // Smoother and snappier ease
        delay: 1.8, // 3.5s bohot lamba tha, isko 1.8s kar diya
        onComplete: () => {
          // Animation khatam hone par storage me save kar do ki user ne dekh liya
          sessionStorage.setItem("hasVisited", "true");
          if (onComplete) onComplete();
        }
      });

      // LOGO ANIMATION (Smooth pop instead of elastic jump)
      gsap.fromTo(".logo-reveal", 
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "back.out(1.5, 0.4)",
          delay: 0.2
        }
      );

      // TEXT ANIMATION
      gsap.fromTo(".loader-text", 
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.5,
          stagger: 0.1,
          ease: "power2.out"
        }
      );
    }, container);

    return () => ctx.revert();
  }, [isFirstVisit, onComplete]);

  // Jab tak check nahi hota, ya agar already visit kar chuka hai, toh kuch mat dikhao (Bypass)
  if (isFirstVisit === null || isFirstVisit === false) return null;

  return (
    <div
      ref={container}
      className="fixed inset-0 bg-white z-[9999] flex flex-col justify-between overflow-hidden text-black"
    >
      {/* Lightweight static background to avoid loading large video files */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img
          src="/solar.avif"
          alt="Solar background"
          className="w-full h-full object-cover"
        />
        {/* REDUCED BLUR & OPACITY */}
        <div className="absolute inset-0 bg-white/40"></div>
      </div>

      {/* Top Text - Responsive Padding */}
      <div className="relative z-10 flex justify-between p-6 md:p-10 uppercase text-[10px] md:text-xs tracking-widest font-bold loader-text text-red-600">
        <span>Energica Sustain Foundation</span>
        <span className="text-right">Maharashtra, IND</span>
      </div>

      {/* CENTER CONTENT - Responsive Logo */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full px-4">
        <img
          src="/loader.png"
          alt="Energica Logo"
          className="w-32 md:w-48 lg:w-60 h-auto mb-8 logo-reveal drop-shadow-2xl"
        />
      </div>

      {/* Bottom Text - Responsive Padding */}
      <div className="relative z-10 flex justify-between p-6 md:p-10 uppercase text-[10px] md:text-xs tracking-widest font-bold loader-text text-red-600">
        <span>Initializing Assets</span>
        <span className="text-right">ESF v2.0</span>
      </div>
    </div>
  );
};

export default Preloader;