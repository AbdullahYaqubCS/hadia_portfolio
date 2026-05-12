import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { experiences } from '../data/portfolio';

const colorMap = {
  brand: {
    dot: 'bg-brand-500',
    border: 'border-brand-500/30',
    badge: 'bg-brand-600/15 text-brand-400',
    line: 'from-brand-500/50',
    hover: 'hover:border-brand-500/40',
  },
  accent: {
    dot: 'bg-accent-500',
    border: 'border-accent-500/30',
    badge: 'bg-accent-500/15 text-accent-400',
    line: 'from-accent-500/50',
    hover: 'hover:border-accent-500/40',
  },
  purple: {
    dot: 'bg-purple-500',
    border: 'border-purple-500/30',
    badge: 'bg-purple-600/15 text-purple-400',
    line: 'from-purple-500/50',
    hover: 'hover:border-purple-500/40',
  },
};

function ExperienceCard({ exp, index }) {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const c = colorMap[exp.color] ?? colorMap.brand;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative pl-8 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      {index < experiences.length - 1 && (
        <div className={`absolute left-[11px] top-5 bottom-0 w-px bg-gradient-to-b ${c.line} to-transparent`} />
      )}

      {/* Dot */}
      <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border-2 border-[#090912] ${c.dot} shadow-lg`} />

      <div className={`glass-card p-6 ${c.hover} transition-all duration-300`}>
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-semibold text-white mb-0.5">{exp.role}</h3>
            <div className="flex items-center gap-2">
              <Briefcase size={12} className="text-slate-500" />
              <span className="text-sm font-medium text-brand-400">{exp.company}</span>
            </div>
          </div>
          <div className="text-right flex flex-col gap-1 items-end">
            <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-medium ${c.badge}`}>
              {exp.type}
            </span>
            <div className="flex items-center gap-1 text-xs text-slate-600">
              <Calendar size={10} />
              {exp.period}
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-600">
              <MapPin size={10} />
              {exp.location}
            </div>
          </div>
        </div>

        {/* Highlights */}
        <ul className="space-y-2">
          {exp.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed">
              <CheckCircle2 size={13} className="text-brand-500 mt-0.5 shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" className="py-28" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4">Career</span>
          <h2 className="section-heading mt-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-slate-500 text-sm mt-3 max-w-md mx-auto">
            From quality engineering at scale to data science internships — building real-world systems that matter.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
