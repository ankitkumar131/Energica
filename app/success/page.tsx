"use client";

import React from 'react';
import HeroSection from '@/components/HeroSection';
import MarqueeSection from '@/components/MarqueeSection'; 
import GallerySection from '@/components/GallerySection'; 
import CTASection from '@/components/CTASection';
import AboutSection from '@/components/AboutSection';
import TechSection from '@/components/TechSection';
import FAQSection from '@/components/FAQSection';
import InfoSection from '@/components/InfoSection';

export default function Home() {
  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white overflow-x-hidden">
        <div id="home">
            <HeroSection/>
        </div>
        <div id="schemes">
            <GallerySection />
        </div>
        <MarqueeSection />
        <div id="tech">
            <TechSection/>
        </div>
        <InfoSection/>
        <div id="about">
            <AboutSection/>
        </div>
        <FAQSection/>
        <CTASection />
        <div id="contact"></div>
    </div>
  );
}