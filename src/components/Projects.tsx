import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Projects() {
  const { data } = usePortfolio();
  const projects = data?.projects || [];
  const filters = ['All', ...Array.from(new Set(projects.map(p => p.category)))];
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = projects.filter(
    (p) => activeFilter === 'All' || p.category === activeFilter
  );

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">Featured Work</h2>
            <p className="text-gray-400 max-w-lg">A selection of intelligent systems and scalable applications I've built.</p>
          </div>
          
          <div className="flex gap-2 p-1 glass-card rounded-full inline-flex">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative glass-card rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300"
              >
                <div className={`h-48 bg-gradient-to-br ${project.gradient} border-b border-white/5 relative flex items-center justify-center overflow-hidden`}>
                   <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                   <h3 className="text-2xl font-heading font-bold text-white/50 z-0">{project.title}</h3>
                </div>
                
                <div className="p-8 relative z-20">
                  <h3 className="text-2xl font-heading font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-6 line-clamp-3">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {(project.tags || []).map(tag => (
                      <span key={tag} className="text-xs font-mono px-3 py-1 bg-white/5 rounded-md text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a href={project.codeUrl || "#"} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors text-sm font-medium border border-white/10">
                      <Github size={16} /> Code
                    </a>
                    <a href={project.demoUrl || "#"} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground transition-colors text-sm font-medium">
                      <ExternalLink size={16} /> Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}