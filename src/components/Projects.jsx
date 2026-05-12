import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ExternalLink, Github, Zap } from 'lucide-react';
import { projects } from '../data/portfolio';

const statusColor = {
  Professional: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  Personal: 'bg-brand-500/15 text-brand-400 border-brand-500/20',
  Academic: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
};

function ProjectCard({ project, index }) {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className="glass-card p-6 hover:border-brand-500/30 transition-all duration-300 group flex flex-col"
    >
      {/* Top */}
      <div className="flex items-start justify-between mb-4">
        <span className="text-3xl">{project.icon}</span>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusColor[project.status] ?? statusColor.Personal}`}>
          {project.status}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-base font-semibold text-white mb-2 group-hover:text-brand-300 transition-colors">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-1">
        {project.description}
      </p>

      {/* Impact */}
      <div className="flex items-start gap-2 mb-5 p-3 rounded-xl bg-brand-600/8 border border-brand-500/15">
        <Zap size={12} className="text-brand-400 mt-0.5 shrink-0" />
        <p className="text-xs text-slate-400 leading-relaxed">{project.impact}</p>
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.map((t) => (
          <span key={t} className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-white/[0.05] text-slate-500 border border-white/[0.06]">
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-2 mt-auto">
        <a
          href="#"
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-brand-400 transition-colors"
          onClick={(e) => e.preventDefault()}
          aria-label="View project on GitHub"
        >
          <Github size={13} />
          Source
        </a>
        <span className="text-slate-700">·</span>
        <a
          href="#"
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-brand-400 transition-colors"
          onClick={(e) => e.preventDefault()}
          aria-label="Live demo"
        >
          <ExternalLink size={13} />
          Live
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section id="projects" className="py-28 relative" ref={ref}>
      <div className="pointer-events-none absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-accent-500/5 blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4">Work</span>
          <h2 className="section-heading mt-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-500 text-sm mt-3 max-w-md mx-auto">
            A selection of professional and personal projects across QA engineering, data science, and AI applications.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-xs text-slate-600 mt-8"
        >
          Projects marked with <span className="text-amber-400">Academic</span> or{' '}
          <span className="text-brand-400">Personal</span> are placeholders — update in{' '}
          <code className="text-slate-500">src/data/portfolio.js</code>
        </motion.p>
      </div>
    </section>
  );
}
