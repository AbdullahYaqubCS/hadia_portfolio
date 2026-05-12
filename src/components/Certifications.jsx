import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Award } from 'lucide-react';
import { certifications } from '../data/portfolio';

export default function Certifications() {
  const { ref, inView } = useInView();

  return (
    <section id="certifications" className="py-28" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4">Credentials</span>
          <h2 className="section-heading mt-4">
            Certifications &amp; <span className="gradient-text">Credentials</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 flex flex-col items-start hover:border-brand-500/30 transition-all duration-300 group"
            >
              <div className="text-3xl mb-4">{cert.icon}</div>
              <h3 className="text-sm font-semibold text-white leading-snug mb-2 group-hover:text-brand-300 transition-colors">
                {cert.title}
              </h3>
              <p className="text-xs text-slate-500 mb-1">{cert.issuer}</p>
              <div className="mt-auto pt-3 flex items-center gap-1.5 text-xs text-slate-600">
                <Award size={11} className="text-brand-500" />
                {cert.year}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
