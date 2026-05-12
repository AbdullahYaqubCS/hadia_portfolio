import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { GraduationCap, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { education, achievements } from '../data/portfolio';

export default function Education() {
  const { ref, inView } = useInView();

  return (
    <section id="education" className="py-28 relative" ref={ref}>
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-brand-600/5 blur-[140px]" />

      <div className="relative max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4">Background</span>
          <h2 className="section-heading mt-4">
            Education &amp; <span className="gradient-text">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Education card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card p-8 hover:border-brand-500/30 transition-all"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-brand-600/15 flex items-center justify-center shrink-0">
                <GraduationCap size={22} className="text-brand-400" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white leading-snug">{education.degree}</h3>
                <p className="text-sm text-brand-400 font-medium mt-0.5">{education.institution}</p>
                <div className="flex flex-wrap gap-3 mt-2">
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Calendar size={11} />
                    {education.period}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin size={11} />
                    {education.location}
                  </span>
                </div>
              </div>
            </div>
            <ul className="space-y-3">
              {education.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed">
                  <CheckCircle2 size={13} className="text-brand-500 mt-0.5 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Achievements grid */}
          <div className="grid sm:grid-cols-2 gap-4 content-start">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.15 + i * 0.08 }}
                className="glass-card p-4 hover:border-brand-500/25 transition-all group"
              >
                <div className="text-2xl mb-2">{a.icon}</div>
                <h4 className="text-xs font-semibold text-white mb-1 group-hover:text-brand-300 transition-colors leading-snug">
                  {a.title}
                </h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">{a.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
