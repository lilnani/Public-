/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Star, ArrowUpRight, Menu, X } from 'lucide-react';

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [time, setTime] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Parallax transforms
  const heroTranslateY = useTransform(scrollY, [0, 600], [0, 240]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const cardUpTranslateY = useTransform(scrollY, [1500, 2500], [0, -100]);
  const cardDownTranslateY = useTransform(scrollY, [1500, 2500], [0, 100]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      setTime(`${hours}:${minutes} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-bg-dark overflow-hidden">
      <div className="noise-overlay" />
      <div className="glow-bg">
        <div className="glow-top-left" />
        <div className="glow-bottom-right" />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={false}
        animate={{ 
          backgroundColor: isScrolled ? 'rgba(5, 5, 5, 0.8)' : 'rgba(5, 5, 5, 0)',
          paddingTop: isScrolled ? '1rem' : '2rem',
          paddingBottom: isScrolled ? '1rem' : '2rem',
          backdropFilter: isScrolled ? 'blur(12px)' : 'blur(0px)',
          borderBottomColor: isScrolled ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0)',
        }}
        className="fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-500"
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="text-2xl font-bold tracking-tighter font-serif">
            Superdesign.
          </a>
          
          <div className="hidden md:flex items-center space-x-10 text-[11px] uppercase tracking-[0.2em] text-gray-400">
            <a href="#expertise" className="hover:text-white transition-colors">Expertise</a>
            <a href="#works" className="hover:text-white transition-colors">Works</a>
            <a href="#perspectives" className="hover:text-white transition-colors">Perspectives</a>
          </div>

          <a href="#contact" className="bg-white text-black px-6 py-2.5 rounded-full text-[11px] uppercase font-bold tracking-widest hover:scale-105 transition-transform">
            Start Project
          </a>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0 select-none">
          <div className="absolute top-0 left-0 w-full h-full opacity-60 mix-blend-screen">
            <img src="https://framerusercontent.com/images/9zvwRJAavKKacVyhFCwHyXW1U.png?width=1536&height=1024" alt="Atmosphere" className="w-full h-full object-cover object-center" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg-dark z-10" />
        </div>

        {/* Floating Elements */}
        <motion.div 
          animate={{ y: [-15, 15, -15], rotate: [0, 2, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-[10%] top-[-10%] md:left-[-5%] md:top-[-15%] w-[50vw] md:w-[40vw] max-w-[800px] z-10 pointer-events-none mix-blend-hard-light opacity-80"
        >
          <img src="https://framerusercontent.com/images/KNhiA5A2ykNYqNkj04Hk6BVg5A.png?width=1540&height=1320" alt="Hand Reaching" className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
        </motion.div>

        <motion.div 
          animate={{ y: [15, -15, 15], rotate: [0, -2, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-[10%] bottom-[-10%] md:right-[-5%] md:bottom-[-5%] w-[45vw] md:w-[35vw] max-w-[700px] z-10 pointer-events-none mix-blend-hard-light opacity-80"
        >
          <img src="https://framerusercontent.com/images/X89VFCABCEjjZ4oLGa3PjbOmsA.png?width=1542&height=1002" alt="Hand Receiving" className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
        </motion.div>

        <motion.div style={{ y: heroTranslateY, opacity: heroOpacity }} className="container mx-auto px-12 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 flex flex-col justify-center text-left">
              <Reveal>
                <div className="mb-6 inline-flex items-center gap-3 text-[10px] text-gray-500 uppercase tracking-[0.3em] font-mono">
                  <span className="w-8 h-px bg-accent"></span>
                  <span>Est. 2024 / NYC</span>
                </div>
                <h1 className="text-6xl md:text-[100px] leading-[0.9] font-medium tracking-tighter mb-8 font-serif">
                  <span className="block">Superdesign.</span>
                  <span className="italic font-light text-[#ffe0e0] opacity-80">The design agent.</span>
                </h1>
              </Reveal>
              
              <Reveal delay={0.2}>
                <p className="text-lg md:text-xl text-gray-400 max-w-md mb-12 font-light italic leading-relaxed">
                  We turn the unseen into the unforgettable. A design agency for those who dare to disappear to be found.
                </p>
              </Reveal>

              <Reveal delay={0.4} className="flex items-center gap-8">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="group cursor-pointer flex items-center gap-4 border border-white/10 px-10 py-5 rounded-full hover:bg-white/5 transition-colors"
                >
                  <span className="text-xs uppercase tracking-widest font-mono">Enter the Void</span>
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                </motion.div>
                
                <div className="text-[11px] text-gray-500 uppercase tracking-widest font-mono">
                  {time} / GMT-5
                </div>
              </Reveal>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-40 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h2 className="text-4xl md:text-6xl lg:text-7xl leading-tight text-white/90 mb-12 font-serif">
                We design the negative space where your brand truly lives.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-xl md:text-3xl text-gray-500 leading-relaxed font-light">
                Elegance is refusal. We remove the noise so your message resonates with absolute clarity.
              </p>
            </Reveal>
          </div>

          <div className="mt-32 grid grid-cols-2 lg:grid-cols-4 gap-12 items-center justify-items-center opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
            {['VOGUE', 'TESLA', 'MOOMA', 'AESOP'].map((brand, i) => (
              <div key={brand}>
                <Reveal delay={i * 0.1}>
                  <span className="text-2xl md:text-3xl font-bold tracking-[0.3em] font-serif">{brand}</span>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Works Section */}
      <section id="works" className="py-40 relative">
        <div className="container mx-auto px-12 relative z-10">
          <Reveal className="mb-32">
            <h2 className="text-5xl md:text-[84px] text-center font-medium tracking-tighter font-serif leading-none">
              Define your <br />
              <span className="italic font-light opacity-80">digital presence</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Card 1 - Red */}
            <motion.div style={{ y: cardDownTranslateY }}>
              <Reveal className="h-full">
                <motion.div 
                  whileHover={{ y: -8 }}
                  className="bg-accent rounded-[40px] p-12 h-[450px] flex flex-col justify-between shadow-[0_30px_60px_-15px_rgba(255,69,0,0.3)] transition-all duration-500 group cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center">
                      <Star className="text-black w-6 h-6" />
                    </div>
                    <span className="text-black/40 font-mono text-xs">01</span>
                  </div>
                  
                  <div>
                    <h3 className="text-4xl md:text-5xl text-black mb-4 font-serif italic tracking-tight">
                      Emerging <br />Talent
                    </h3>
                    <p className="text-black/70 text-base leading-snug">
                      We provide the atmosphere for the spark to ignite into reality.
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            </motion.div>

            {/* Card 2 - Black */}
            <motion.div style={{ y: cardUpTranslateY }} className="md:mt-32">
              <Reveal delay={0.2} className="h-full">
                <motion.div 
                  whileHover={{ y: -8 }}
                  className="bg-[#111] border border-white/10 rounded-[40px] p-12 h-[450px] flex flex-col justify-between transition-all duration-500 group cursor-pointer hover:border-white/20"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/40">
                      <ArrowUpRight className="w-6 h-6" />
                    </div>
                    <span className="text-white/20 font-mono text-xs">02</span>
                  </div>
                  
                  <div>
                    <h3 className="text-4xl md:text-5xl text-white mb-4 font-serif italic tracking-tight">
                      Evolving <br />Legacy
                    </h3>
                    <p className="text-gray-500 text-base leading-snug">
                      Permanence is our craft. Ensure you never leave their minds.
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-bg-dark relative overflow-hidden">
        <div className="container mx-auto px-12 relative z-10 flex flex-col gap-12">
          <div className="flex items-center justify-between">
            <div className="flex gap-12 text-[10px] uppercase tracking-[0.25em] text-gray-600 font-bold">
              {['VOGUE', 'TESLA', 'MOOMA', 'AESOP'].map(brand => (
                <span key={brand} className="hover:text-gray-400 cursor-pointer transition-colors">{brand}</span>
              ))}
            </div>
            <div className="text-[10px] uppercase tracking-[0.1em] text-gray-600 font-mono">
              © 2024 SUPERDESIGN AGENT
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-40 overflow-hidden pointer-events-none flex items-end justify-center">
            <span className="text-[16vw] font-bold text-white/[0.03] translate-y-1/3 tracking-tighter font-serif">
              SUPERDESIGN.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
