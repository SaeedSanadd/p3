import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const experiences = [
  {
    year: '2023 - Present',
    role: 'Senior Creative Developer',
    company: 'Cosmic Studio',
    description: 'Leading a team of developers creating award-winning WebGL experiences for global brands.',
  },
  {
    year: '2021 - 2023',
    role: 'Frontend Engineer',
    company: 'Digital Horizon',
    description: 'Architected and built performant, animated React applications. Introduced GSAP and Three.js into the company stack.',
  },
  {
    year: '2019 - 2021',
    role: 'UI/UX Developer',
    company: 'Nexus Creative',
    description: 'Designed and implemented interactive interfaces with a focus on micro-interactions and smooth transitions.',
  },
];

const ExperienceCard = ({ exp, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className={`flex w-full ${index % 2 === 0 ? 'justify-start' : 'justify-end'} relative mb-16`}
    >
      <div className={`w-full md:w-[45%] glass p-8 rounded-3xl relative group hover-target`}>
        {/* Connection line to center (desktop) */}
        <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-[10%] h-[2px] bg-purple-500/30 ${index % 2 === 0 ? '-right-[10%]' : '-left-[10%]'}`} />
        
        {/* Node (desktop) */}
        <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)] ${index % 2 === 0 ? '-right-[10%] translate-x-1/2' : '-left-[10%] -translate-x-1/2'}`} />

        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
        
        <div className="relative z-10">
          <span className="text-purple-400 font-mono tracking-widest text-sm mb-2 block">{exp.year}</span>
          <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
          <h4 className="text-gray-400 text-lg mb-4">{exp.company}</h4>
          <p className="text-gray-500 leading-relaxed">{exp.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 px-4 md:px-20 max-w-7xl mx-auto w-full relative">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Timeline of <span className="text-gradient">Evolution</span>
        </h2>
      </div>

      <div className="relative w-full">
        {/* Central Line (Desktop) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gray-800 -translate-x-1/2">
          <motion.div 
            className="w-full bg-gradient-to-b from-purple-500 to-pink-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]"
            style={{ height: lineHeight }}
          />
        </div>

        {/* Line (Mobile) */}
        <div className="md:hidden absolute left-4 top-0 bottom-0 w-[2px] bg-gray-800">
          <motion.div 
            className="w-full bg-gradient-to-b from-purple-500 to-pink-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]"
            style={{ height: lineHeight }}
          />
        </div>

        <div className="space-y-8 md:space-y-0 pl-10 md:pl-0">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
