
"use client";
import React from 'react';
import HeroSection from '../components/HeroSection';
import MarqueeSection from '../components/MarqueeSection'; // NEW
import GallerySection from '../components/GallerySection'; // (Schemes)
// NEW
import CTASection from '../components/CTASection';
import AboutSection from '../components/AboutSection';
import TechSection from '../components/TechSection';
import FAQSection from '../components/FAQSection';
import InfoSection from '../components/InfoSection';

const Home = () => {
  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white overflow-x-hidden">
        
        {/* HERO */}
        <div id="home">
            <HeroSection/>
        </div>


             {/* SCHEMES (Horizontal Scroll) */}
        <div id="schemes">
            <GallerySection />
        </div>
   
        

        {/* IMPACT STRIP */}
        <MarqueeSection />


        
        <div id="tech">
            <TechSection/>
        </div>

        <InfoSection/>

        {/* ABOUT / INFRASTRUCTURE */}
        <div id="about">
            <AboutSection/>
        </div>

   

        <FAQSection/>

        {/* CORE TECHNOLOGY */}
        

        

        {/* CONTACT CALL TO ACTION */}
        <CTASection />

        {/* FOOTER */}
        <div id="contact">
            
        </div>
        
    </div>
  );
};

export default Home;