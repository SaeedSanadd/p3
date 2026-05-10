import { motion } from 'framer-motion';
import { useRef } from 'react';

const skills = [
  { name: 'React', x: '-20vw', y: '-10vh', color: '#61DAFB' },
  { name: 'Three.js', x: '15vw', y: '-20vh', color: '#000000' },
  { name: 'GSAP', x: '25vw', y: '10vh', color: '#88CE02' },
  { name: 'Tailwind', x: '-15vw', y: '15vh', color: '#38B2AC' },
  { name: 'Framer Motion', x: '0vw', y: '-25vh', color: '#E902B5' },
  { name: 'WebGL', x: '-30vw', y: '5vh', color: '#990000' },
  { name: 'Vite', x: '35vw', y: '-5vh', color: '#646CFF' },
  { name: 'Next.js', x: '5vw', y: '20vh', color: '#ffffff' },
];

const SkillBadge = ({ name, x, y, color }) => {
  return (
    <motion.div
      className="absolute flex items-center justify-center p-4 rounded-full glass cursor-pointer hover-target group"
      whileHover={{ scale: 1.2, zIndex: 50 }}
      initial={{ x: 0, y: 0, opacity: 0 }}
      whileInView={{ x, y, opacity: 1 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ duration: 1.5, type: 'spring', bounce: 0.3 }}
      style={{
        boxShadow: `0 0 0 rgba(0,0,0,0)`,
      }}
      whileHover={{
        boxShadow: `0 0 20px ${color}80`,
      }}
    >
      <span className="font-mono font-bold tracking-wider text-sm md:text-base group-hover:text-white transition-colors" style={{ textShadow: `0 0 10px ${color}50` }}>
        {name}
      </span>
    </motion.div>
  );
};

const Skills = () => {
  const containerRef = useRef(null);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0520] to-transparent z-[-1]" />
      
      <div className="text-center z-10 mb-20 pointer-events-none">
        <h2 className="text-5xl md:text-7xl font-bold mb-4 opacity-10">TECH ARSENAL</h2>
        <p className="text-xl text-gray-500">The tools I use to shape the cosmos.</p>
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        {skills.map((skill, index) => (
          <SkillBadge key={index} {...skill} />
        ))}
      </div>
    </section>
  );
};

export default Skills;
