import { motion } from 'framer-motion';
import { Terminal, Code, Brain, Network, Cpu, Settings, LucideIcon } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const iconMap: Record<string, any> = {
  Terminal: Terminal,
  Code: Code,
  Brain: Brain,
  Network: Network,
  Cpu: Cpu,
  Settings: Settings,
};

export default function Timeline() {
  const { data } = usePortfolio();
  const timeline = data?.timeline || [];
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">Learning Journey</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">The evolution of my technical expertise.</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 transform md:-translate-x-1/2" />
          
          <div className="space-y-12">
            {timeline.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const IconComponent = iconMap[item.icon] || Code;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="md:w-1/2" />
                  
                  <div className="absolute left-4 md:left-1/2 w-10 h-10 rounded-full bg-background border border-primary text-primary flex items-center justify-center transform -translate-x-1/2 z-10">
                    <IconComponent size={20} />
                  </div>

                  <div className={`md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-colors">
                      <span className="text-primary font-mono text-sm mb-2 block">{item.period}</span>
                      <h3 className="text-xl font-heading font-bold text-white mb-3">{item.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}