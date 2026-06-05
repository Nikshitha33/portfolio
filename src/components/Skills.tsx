import { motion } from 'framer-motion';
import {
  SiPython, SiJavascript, SiMysql,
  SiTensorflow, SiPytorch, SiReact,
  SiGit, SiOpencv, SiFastapi, SiScikitlearn
} from 'react-icons/si';
import { Brain, Cpu, Code2, Database, Network, LucideIcon } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const iconMap: Record<string, any> = {
  'Python': SiPython,
  'JavaScript': SiJavascript,
  'SQL': SiMysql,
  'Machine Learning': Brain,
  'Deep Learning': Network,
  'CNNs': Cpu,
  'LLMs & RAG': Database,
  'NLP': Code2,
  'TensorFlow': SiTensorflow,
  'PyTorch': SiPytorch,
  'FastAPI': SiFastapi,
  'React': SiReact,
  'OpenCV': SiOpencv,
  'Scikit-learn': SiScikitlearn,
  'Git': SiGit,
};

export default function Skills() {
  const { data } = usePortfolio();
  const skillGroups = data?.skillGroups || [];

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">Technical Arsenal</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Tools and technologies I use to bring ideas to life.</p>
        </motion.div>

        <div className="space-y-16">
          {skillGroups.map((group, groupIdx) => (
            <div key={groupIdx}>
              <h3 className="text-xl font-heading font-semibold text-white mb-6 flex items-center gap-4">
                <span className="h-px bg-gradient-to-r from-primary/50 to-transparent flex-1" />
                {group.title}
                <span className="h-px bg-gradient-to-l from-primary/50 to-transparent flex-1" />
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {group.skills.map((skillName, idx) => {
                  const IconComponent = iconMap[skillName] || Code2;
                  return (
                    <motion.div
                      key={skillName}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="glass-card rounded-xl p-6 flex flex-col items-center justify-center gap-4 group hover:border-primary/50 transition-colors"
                    >
                      <IconComponent className="w-8 h-8 text-gray-400 group-hover:text-primary transition-colors" />
                      <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors text-center">
                        {skillName}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}