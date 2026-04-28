"use client";

import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from 'next/navigation';

type NavItem = {
    name: string;
    id: string;
    path: string;
    children?: Array<{ name: string; path: string; id: string }>;
};

const navItems = [
    { name: "About Us", id: "about", path: "/about" },
    { name: "Awareness Campaigns", id: "schemes", path: "/awarenesscampaign" },
    { name: "Training Campaigns", id: "training", path: "/training" },
    {
        name: "Consultation",
        id: "consultation",
        path: "/consultation",
        children: [
            {
                name: "Business consultation (B2B)",
                id: "business-consultation",
                path: "/consultation/business-consultation"
            },
            {
                name: "Solar schemes domestic / residential (B2C)",
                id: "domestic-residential-solar",
                path: "/consultation/domestic-residential-solar"
            },
            {
                name: "Commercial and industrial solar (B2B)",
                id: "commercial-industrial-solar",
                path: "/consultation/commercial-industrial-solar"
            }
        ]
    },
    { name: "Contact Us", id: "contact", path: "/contact" }
] satisfies NavItem[];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isHidden, setIsHidden] = useState(false);

    const router = useRouter();
    const pathname = usePathname();
    const { scrollY } = useScroll();

    // Hide Navbar on scroll down, show on scroll up
    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() || 0;
        if (latest < 50) setIsHidden(false);
        else if (latest > previous && latest > 50) setIsHidden(true);
        else if (latest < previous) setIsHidden(false);
    });

    // Smoother Navigation Logic
    const handleNavigate = (path: string, id: string) => {
        setIsOpen(false); 
        
        setTimeout(() => {
            if (path !== pathname) {
                router.push(path);
            } else if (id && path === "/") {
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({ behavior: "smooth" });
            } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        }, 700); 
    };

    // --- ANIMATION VARIANTS ---
    const menuVariants = {
        closed: { x: "100%", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] } },
        open: { x: "0%", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] } }
    };

    const linkVariants = {
        closed: { x: 50, opacity: 0 },
        open: (i: number) => ({
            x: 0, 
            opacity: 1, 
            // ✅ FIX: Added `as const` so TypeScript knows exactly what kind of string this is
            transition: { delay: 0.2 + (i * 0.08), duration: 0.5, ease: "easeOut" as const }
        })
    };

    return (
        <div style={{ fontFamily: "'Montserrat', sans-serif" }}>
            
            {/* === TOP NAVBAR BAR === */}
            <motion.nav
                className="fixed top-0 left-0 w-full z-[120] flex justify-between items-center px-4 md:px-12 py-3 md:py-4 bg-white shadow-sm border-b border-gray-100"
                variants={{
                    visible: { y: 0, opacity: 1 },
                    hidden: { y: "-100%", opacity: 0 }
                }}
                animate={isHidden && !isOpen ? "hidden" : "visible"}
                transition={{ duration: 0.4, ease: "easeInOut" }}
            >
                {/* Brand Logo Group */}
                <motion.div
                    onClick={() => handleNavigate("/", "home")}
                    className="cursor-pointer z-[130] flex flex-col items-start"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    title="Energica Sustain Foundation - Solar and Renewable Energy Solutions"
                >
                    <span className="text-3xl md:text-[42px] font-black tracking-tighter uppercase text-[#C80000] leading-none flex items-start">
                        ENERGICA<sup className="text-lg md:text-2xl ml-1 mt-0.5 md:mt-1 font-bold">®</sup>
                    </span>
                    <span className="text-[8px] md:text-[12px] font-medium text-[#C80000] tracking-wide mt-1">
                        Grid tied <span className="mx-1 font-light">|</span> Off grid <span className="mx-1 font-light">|</span> Hybrid <span className="mx-1 font-light">|</span> Micro <span className="mx-1 font-light">|</span> Utility
                    </span>
                </motion.div>

                {/* Hamburger Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`z-[130] relative flex flex-col justify-center items-center w-12 h-12 md:w-14 md:h-14 rounded-full transition-colors duration-500 focus:outline-none ${
                        isOpen ? 'bg-[#C80000]' : 'bg-[#f1f1f1] hover:bg-gray-200'
                    }`}
                    aria-label="Toggle Menu"
                >
                    <div className="relative w-5 md:w-6 h-[14px]">
                        <span className={`absolute left-0 w-full h-[2px] rounded-full transition-all duration-300 ${
                            isOpen ? 'bg-white rotate-45 top-[6px]' : 'bg-[#C80000] top-0'
                        }`}></span>
                        <span className={`absolute left-0 w-full h-[2px] top-[6px] rounded-full transition-all duration-200 ${
                            isOpen ? 'bg-transparent opacity-0 scale-x-0' : 'bg-[#C80000]'
                        }`}></span>
                        <span className={`absolute left-0 w-full h-[2px] rounded-full transition-all duration-300 ${
                            isOpen ? 'bg-white -rotate-45 top-[6px]' : 'bg-[#C80000] top-[12px]'
                        }`}></span>
                    </div>
                </button>
            </motion.nav>

            {/* === FULL-SCREEN MENU OVERLAY === */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={menuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="fixed inset-0 w-screen h-screen bg-[#C80000] text-white z-[100] flex flex-col justify-center overflow-hidden"
                    >
                        {/* Noise Texture */}
                        <div className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/7/76/Noise.png")' }}></div>

                        <div className="flex flex-col h-full justify-center w-full max-w-7xl mx-auto px-8 md:px-24 relative z-10 pt-20">
                            <ul className="flex flex-col gap-8 md:gap-12 w-full">
                                {navItems.map((item, idx) => (
                                    <li key={idx} className="w-full relative">
                                        <motion.button
                                            custom={idx}
                                            variants={linkVariants}
                                            initial="closed"
                                            animate="open"
                                            exit="closed"
                                            onClick={() => handleNavigate(item.path, item.id)}
                                            className="group relative flex flex-col items-start w-full text-[10vw] sm:text-[8vw] md:text-[6vw] lg:text-[70px] font-black italic uppercase tracking-tighter leading-[0.9] text-white focus:outline-none"
                                        >
                                            
                                            {/* TEXT */}
                                            <span className="relative z-10 transition-transform duration-700 ease-[0.19,1,0.22,1] group-hover:translate-x-4 md:group-hover:translate-x-8 text-left inline-block">
                                                {item.name}
                                                
                                                {/* UNDERLINE WITH GREEN DOT */}
                                                <div className="absolute left-0 -bottom-2 md:-bottom-4 flex items-center z-20 w-0 opacity-0 group-hover:w-full group-hover:opacity-100 transition-all duration-700 ease-[0.19,1,0.22,1] pointer-events-none">
                                                    
                                                    {/* Solid White Line */}
                                                    <div className="h-[2px] md:h-[4px] bg-white flex-grow"></div>
                                                    
                                                    {/* White Ring with Green Dot */}
                                                    <div className="flex-shrink-0 flex items-center justify-center w-6 h-6 md:w-10 md:h-10 rounded-full border-[1.5px] border-white/40 bg-[#C80000] ml-[-12px] md:ml-[-20px] relative z-30">
                                                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-[#22c55e]"></div>
                                                    </div>
                                                    
                                                </div>
                                            </span>

                                        </motion.button>

                                        {item.children && (
                                            <div className="mt-4 ml-1 md:ml-2 grid gap-3">
                                                {item.children.map((child) => (
                                                    <button
                                                        key={child.path}
                                                        onClick={() => handleNavigate(child.path, child.id)}
                                                        className="text-left text-xs sm:text-sm md:text-base font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-white transition-colors"
                                                    >
                                                        {child.name}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Footer Info */}
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="absolute bottom-6 md:bottom-10 left-8 md:left-24 z-10 text-white/40 text-[10px] md:text-[11px] uppercase tracking-widest"
                        >
                            © Energica Sustain Foundation // 2026
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default Navbar;