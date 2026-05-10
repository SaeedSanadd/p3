import { useEffect, useState, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const [cursorState, setCursorState] = useState('default'); // 'default', 'hover', 'magnetic', 'view'
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [magneticPosition, setMagneticPosition] = useState({ x: 0, y: 0 });

  // Spring physics for smooth movement
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      if (cursorState !== 'magnetic') {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
      }
    };

    const handleMouseOver = (e) => {
      const magneticTarget = e.target.closest('.magnetic-target');
      const viewTarget = e.target.closest('.view-target');
      const hoverTarget = e.target.closest('a, button, input, textarea, select, .hover-target');

      if (viewTarget) {
        setCursorState('view');
      } else if (magneticTarget) {
        setCursorState('magnetic');
        // Calculate center of magnetic target
        const rect = magneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        setMagneticPosition({ x: centerX, y: centerY });
        cursorX.set(centerX);
        cursorY.set(centerY);
      } else if (hoverTarget) {
        setCursorState('hover');
      } else {
        setCursorState('default');
      }
    };

    const handleMouseMove = (e) => {
      const magneticTarget = e.target.closest('.magnetic-target');
      if (magneticTarget && cursorState === 'magnetic') {
        const rect = magneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Calculate distance from center
        const distX = e.clientX - centerX;
        const distY = e.clientY - centerY;
        
        // Move target slightly (magnetic pull effect)
        magneticTarget.style.transform = `translate(${distX * 0.2}px, ${distY * 0.2}px)`;
        
        // Move cursor slightly towards mouse but keep it anchored
        cursorX.set(centerX + distX * 0.1);
        cursorY.set(centerY + distY * 0.1);
      }
    };

    const handleMouseOut = (e) => {
      const magneticTarget = e.target.closest('.magnetic-target');
      if (magneticTarget) {
        magneticTarget.style.transform = `translate(0px, 0px)`;
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, [cursorState, cursorX, cursorY]);

  const variants = {
    default: {
      width: 32,
      height: 32,
      x: "-50%",
      y: "-50%",
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.5)',
      mixBlendMode: 'difference'
    },
    hover: {
      width: 64,
      height: 64,
      x: "-50%",
      y: "-50%",
      backgroundColor: 'rgba(255, 255, 255, 1)',
      border: 'none',
      mixBlendMode: 'difference'
    },
    magnetic: {
      width: 64,
      height: 64,
      x: "-50%",
      y: "-50%",
      backgroundColor: 'rgba(255, 255, 255, 1)',
      border: 'none',
      mixBlendMode: 'difference'
    },
    view: {
      width: 100,
      height: 100,
      x: "-50%",
      y: "-50%",
      backgroundColor: 'rgba(255, 255, 255, 1)',
      border: 'none',
      mixBlendMode: 'difference'
    }
  };

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center overflow-hidden"
        style={{ x: cursorX, y: cursorY }}
        variants={variants}
        animate={cursorState}
        transition={{ type: 'tween', duration: 0.2 }}
      >
        <motion.span 
          className="text-black font-bold text-xs tracking-widest absolute"
          initial={{ opacity: 0, y: 10 }}
          animate={{ 
            opacity: cursorState === 'view' ? 1 : 0,
            y: cursorState === 'view' ? 0 : 10
          }}
        >
          VIEW
        </motion.span>
      </motion.div>
      <div
        className="fixed top-0 left-0 w-1 h-1 bg-white rounded-full pointer-events-none z-[10000] mix-blend-difference"
        style={{
          transform: `translate(${mousePosition.x - 2}px, ${mousePosition.y - 2}px)`,
          opacity: cursorState === 'default' ? 1 : 0
        }}
      />
    </>
  );
};

export default CustomCursor;
