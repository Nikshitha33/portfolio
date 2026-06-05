import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

export default function About() {
  const { data } = usePortfolio();
  const about = data?.about || { title: "", paragraphs: [], interests: [] };

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-secondary blur-xl opacity-50 animate-pulse" />
                <div className="relative w-full h-full rounded-full glass-card flex items-center justify-center border-2 border-white/20">
                  <span className="text-6xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500">
                    AI
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-white">
                {about.title}
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed mb-8">
                {about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {about.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-gray-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}