import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { splitText } from '../utils/textSplitter';

const Hero = ({ hasLoaded }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!hasLoaded) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Animate character by character
      tl.to('.char-element', {
        y: '0%',
        opacity: 1,
        duration: 1,
        stagger: 0.02,
        ease: 'expo.out',
        delay: 0.2
      })
      .to('.hero-fade', {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out'
      }, "-=0.5");
      
    }, containerRef);

    return () => ctx.revert();
  }, [hasLoaded]);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center px-4 md:px-20 overflow-hidden">
      <div className="z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        <div className="flex-1">
          <p className="text-gray-400 font-mono tracking-widest uppercase mb-6 text-sm md:text-base opacity-0 translate-y-4 hero-fade">
            System Initialized // V2.0
          </p>
          
          <h1 className="text-6xl md:text-[7rem] font-bold tracking-tighter leading-[0.9] mb-8 uppercase mix-blend-difference">
            <div className="overflow-hidden">
              {splitText("QUANTUM")}
            </div>
            <div className="overflow-hidden">
              {splitText("ANOMALY")}
            </div>
          </h1>
          
          <p className="max-w-xl text-gray-400 text-lg md:text-xl mb-12 opacity-0 translate-y-4 hero-fade leading-relaxed">
            I construct experimental digital interfaces that push the boundaries of interaction, physics, and typography. Welcome to the distortion.
          </p>
          
          <div className="opacity-0 translate-y-4 hero-fade">
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="magnetic-target glass px-10 py-5 rounded-full text-white font-medium tracking-widest uppercase text-sm flex items-center gap-4 group"
            >
              <span>Initialize Sequence</span>
              <div className="w-2 h-2 rounded-full bg-white group-hover:scale-150 transition-transform" />
            </motion.button>
          </div>
        </div>

        <div className="hidden md:flex flex-1 justify-end opacity-0 translate-y-4 hero-fade">
          <div className="w-64 h-64 border border-white/20 rounded-full relative animate-[spin_20s_linear_infinite] flex items-center justify-center">
            <div className="absolute inset-2 border-t border-b border-white/40 rounded-full animate-[spin_10s_linear_infinite_reverse]" />
            <div className="w-2 h-2 bg-white rounded-full absolute top-0 animate-ping" />
            <span className="font-mono text-xs text-white/50 animate-none !rotate-0 absolute">CORE</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
