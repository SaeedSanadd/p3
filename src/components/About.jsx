import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-card', 
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          stagger: 0.2,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 80%",
            scrub: 1,
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen py-20 px-4 md:px-20 flex items-center">
      <motion.div style={{ y, opacity }} className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <div ref={textRef} className="space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold">
            Bridging <span className="text-gradient">Logic</span> & <span className="text-gradient">Art</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            I don't just write code; I craft experiences. My journey in the digital cosmos is driven by an obsession with pixel-perfect design, smooth motion, and performant architectures.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed">
            By blending advanced 3D rendering with cutting-edge frontend frameworks, I create websites that don't just exist—they live, breathe, and leave a lasting impression.
          </p>
          
          <div className="pt-4 flex gap-4">
            <div className="glass p-4 rounded-xl flex-1 text-center about-card">
              <h3 className="text-3xl font-bold text-white mb-2">5+</h3>
              <p className="text-sm text-gray-400 uppercase tracking-wider">Years Exp.</p>
            </div>
            <div className="glass p-4 rounded-xl flex-1 text-center about-card">
              <h3 className="text-3xl font-bold text-white mb-2">50+</h3>
              <p className="text-sm text-gray-400 uppercase tracking-wider">Projects</p>
            </div>
          </div>
        </div>

        <div className="relative h-[600px] w-full rounded-3xl overflow-hidden glass p-4 flex items-center justify-center about-card group">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative z-10 text-center">
            {/* A placeholder for a 3D model or an abstract art piece */}
            <div className="w-64 h-64 rounded-full border border-purple-500/30 flex items-center justify-center relative animate-[spin_20s_linear_infinite]">
              <div className="w-48 h-48 rounded-full border border-pink-500/30 absolute animate-[spin_15s_linear_infinite_reverse]" />
              <div className="w-32 h-32 rounded-full border border-blue-500/30 absolute animate-[spin_10s_linear_infinite]" />
              <span className="animate-none !rotate-0 absolute font-mono text-sm tracking-widest text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.5)]">INNER CORE</span>
            </div>
          </div>
        </div>
        
      </motion.div>
    </section>
  );
};

export default About;
