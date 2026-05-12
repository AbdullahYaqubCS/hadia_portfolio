import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { skills, techStack } from '../data/portfolio';

function SkillBar({ name, level, delay }) {
  const { ref, inView } = useInView({ threshold: 0.1 });
  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-slate-300 font-medium">{name}</span>
        <span className="text-slate-600">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: delay ?? 0, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" className="py-28 relative" ref={ref}>
      {/* Background blob */}
      <div className="pointer-events-none absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-brand-600/5 blur-[140px]" />

      <div className="relative max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4">Expertise</span>
          <h2 className="section-heading mt-4">
            Skills &amp; <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-slate-500 text-sm mt-3 max-w-md mx-auto">
            A blend of software quality engineering, data science, and AI tools I use to build and ship with confidence.
          </p>
        </motion.div>

        {/* Skill categories */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
          {skills.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + ci * 0.1 }}
              className="glass-card p-6 hover:border-brand-500/20 transition-colors"
            >
              <h3 className="text-xs font-semibold text-brand-400 tracking-wider uppercase mb-5">
                {cat.category}
              </h3>
              {cat.items.map((item, ii) => (
                <SkillBar key={item.name} name={item.name} level={item.level} delay={0.05 * ii} />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech pill cloud */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-xs text-slate-600 uppercase tracking-widest mb-5">Technologies &amp; Tools</p>
          <div className="flex flex-wrap justify-center gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-medium rounded-full glass-card text-slate-400 hover:text-white hover:border-brand-500/40 transition-all duration-200 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
