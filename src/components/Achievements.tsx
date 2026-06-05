import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Brain, Code2, Trophy } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

const iconMap: Record<string, any> = {
  Brain: Brain,
  Code2: Code2,
  Trophy: Trophy,
};

interface AchievementCardProps {
  iconName: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
  delay: number;
  color: string;
}

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function AchievementCard({ iconName, value, suffix, label, description, delay, color }: AchievementCardProps) {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(value, 2000, inView);
  const IconComponent = iconMap[iconName] || Brain;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative group"
    >
      <div
        className="absolute -inset-px rounded-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(135deg, ${color}40, transparent, ${color}20)` }}
      />
      <div className="relative rounded-2xl p-8 bg-white/[0.03] backdrop-blur-sm border border-white/10 group-hover:border-white/20 transition-all duration-500 text-center">
        <div
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 mx-auto"
          style={{ background: `${color}20`, border: `1px solid ${color}40` }}
        >
          <div style={{ color }}><IconComponent size={28} /></div>
        </div>

        <div className="mb-2">
          <span
            className="text-6xl font-bold font-mono tracking-tight"
            style={{ color }}
          >
            {count}
          </span>
          <span className="text-3xl font-bold" style={{ color }}>{suffix}</span>
        </div>

        <h3 className="text-xl font-semibold text-white mb-3">{label}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>

        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: color }}
        />
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  const { data } = usePortfolio();
  const achievements = data?.achievements || [];

  return (
    <section id="achievements" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold tracking-widest text-cyan-400 uppercase mb-4">
            Impact
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            By the{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Numbers
            </span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            A track record of building, learning, and solving — measured in projects shipped and technologies mastered.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <AchievementCard
              key={item.id || idx}
              iconName={item.icon}
              value={item.value}
              suffix={item.suffix}
              label={item.label}
              description={item.description}
              delay={idx * 0.15}
              color={item.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
