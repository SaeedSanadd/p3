import { motion } from 'framer-motion';
import { useRef } from 'react';

const projects = [
  {
    id: 1,
    title: 'Nebula E-Commerce',
    category: 'Fullstack Web3',
    description: 'A futuristic shopping experience built with React Three Fiber and blockchain integration.',
    image: 'bg-gradient-to-br from-indigo-500 to-purple-600',
  },
  {
    id: 2,
    title: 'Quantum Analytics',
    category: 'Data Visualization',
    description: 'Immersive 3D data visualization dashboard for complex datasets.',
    image: 'bg-gradient-to-br from-emerald-500 to-teal-700',
  },
  {
    id: 3,
    title: 'Void Architecture',
    category: 'Portfolio',
    description: 'Award-winning portfolio for an architectural firm focusing on brutalist designs.',
    image: 'bg-gradient-to-br from-rose-500 to-orange-600',
  },
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 1, ease: 'easeOut', delay: index * 0.1 }}
      className="view-target group relative w-full h-[500px] rounded-sm overflow-hidden cursor-none"
    >
      <div className={`absolute inset-0 ${project.image} opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-sm font-mono tracking-widest text-white/70 mb-2 uppercase">{project.category}</p>
        <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>
        <p className="text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          {project.description}
        </p>
      </div>

      {/* Glossy overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section className="py-32 px-4 md:px-20 max-w-7xl mx-auto w-full">
      <div className="mb-20">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Featured <span className="text-gradient">Constellations</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl">
          A selection of my most recent and ambitious projects. Each one is a unique universe crafted with attention to detail and performance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
