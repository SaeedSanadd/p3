import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

const Preloader = ({ setHasLoaded }) => {
  const [counter, setCounter] = useState(0);
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const glitchRef = useRef(null);

  useEffect(() => {
    // Prevent scrolling while preloader is active
    document.body.style.overflow = 'hidden';

    // Simulate loading progress
    let count = 0;
    const interval = setInterval(() => {
      count += Math.floor(Math.random() * 10) + 1;
      if (count >= 100) {
        count = 100;
        clearInterval(interval);
        
        // Trigger exit animation
        const tl = gsap.timeline({
          onComplete: () => {
            document.body.style.overflow = '';
            setHasLoaded(true);
          }
        });

        tl.to(textRef.current, {
          scale: 1.5,
          opacity: 0,
          duration: 0.8,
          ease: "power4.in"
        })
        .to(containerRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: "expo.inOut"
        }, "-=0.4");
      }
      setCounter(count);
    }, 30);

    // Glitch effect loop
    const glitchInterval = setInterval(() => {
      if (glitchRef.current) {
        gsap.to(glitchRef.current, {
          x: () => Math.random() * 10 - 5,
          y: () => Math.random() * 10 - 5,
          skewX: () => Math.random() * 20 - 10,
          duration: 0.1,
          onComplete: () => {
            gsap.to(glitchRef.current, { x: 0, y: 0, skewX: 0, duration: 0.1 });
          }
        });
      }
    }, 2000);

    return () => {
      clearInterval(interval);
      clearInterval(glitchInterval);
      document.body.style.overflow = '';
    };
  }, [setHasLoaded]);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[99999] bg-[#030014] flex flex-col items-center justify-center pointer-events-none"
    >
      <div ref={textRef} className="relative">
        <h1 
          className="text-8xl md:text-[12rem] font-bold font-mono tracking-tighter text-white opacity-10 absolute inset-0 blur-sm mix-blend-screen"
        >
          {counter.toString().padStart(3, '0')}
        </h1>
        <h1 
          ref={glitchRef}
          className="text-8xl md:text-[12rem] font-bold font-mono tracking-tighter text-transparent relative z-10"
          style={{ WebkitTextStroke: '2px white' }}
        >
          {counter.toString().padStart(3, '0')}
        </h1>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-[1px] bg-white/20 overflow-hidden">
        <div 
          className="h-full bg-white transition-all duration-75"
          style={{ width: `${counter}%` }}
        />
      </div>
    </div>
  );
};

export default Preloader;
