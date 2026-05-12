import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Code2, Brain, Palette, Rocket } from 'lucide-react';
import { profile } from '../data/portfolio';

const traits = [
  {
    icon: Brain,
    title: "AI-Driven Thinker",
    desc: "Certified in Generative AI and Azure, applying intelligent tooling to real-world engineering and QA challenges.",
  },
  {
    icon: Code2,
    title: "Quality Advocate",
    desc: "Testing software at scale — building rigorous, reliable processes that let great products ship with confidence.",
  },
  {
    icon: Rocket,
    title: "Data Scientist",
    desc: "Turning raw data into actionable insights using Python, scikit-learn, and modern ML pipelines.",
  },
  {
    icon: Palette,
    title: "Creative Edge",
    desc: "Artistic pursuits like doodling bring a unique, design-aware perspective to every technical problem I solve.",
  },
];

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="py-28 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4">About me</span>
          <h2 className="section-heading mt-4">
            Who I am &amp; <span className="gradient-text">what I do</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Quote/story */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <blockquote className="text-xl sm:text-2xl text-slate-300 leading-relaxed font-light italic border-l-2 border-brand-500 pl-6 mb-8">
              "I believe in the power of continuous learning — combining technical expertise with creativity to solve problems that matter."
            </blockquote>
            <p className="text-slate-400 leading-relaxed mb-5">
              I'm a Computer Science graduate from Forman Christian College University (FCCU), Lahore — where I spent four years building a strong foundation in algorithms, AI, data systems, and software engineering.
            </p>
            <p className="text-slate-400 leading-relaxed mb-5">
              Today, I work as an <strong className="text-white">Associate Software Quality Assurance Engineer at Dubizzle Labs</strong>, one of the largest classifieds marketplaces in the MENA region. I also bring hands-on data science experience from an internship at <strong className="text-white">10Pearls</strong>, where I built ML pipelines and applied AI to real product problems.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Outside of work, you'll find me exploring the latest in generative AI, doodling in my sketchbook, or building tools that make developers' lives easier.
            </p>

            <div className="mt-8 flex gap-8">
              {[
                { label: "Years of Study", value: "4+" },
                { label: "Certifications", value: "4" },
                { label: "Production Systems", value: "2+" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-3xl font-display font-bold gradient-text">{s.value}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Trait cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {traits.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="glass-card p-5 hover:border-brand-500/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-600/15 flex items-center justify-center mb-4 group-hover:bg-brand-600/25 transition-colors">
                  <t.icon size={18} className="text-brand-400" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-2">{t.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
