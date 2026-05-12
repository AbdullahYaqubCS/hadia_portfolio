import { motion } from 'framer-motion';
import { ArrowDown, Mail, Linkedin, Github, MapPin, Sparkles } from 'lucide-react';
import { profile } from '../data/portfolio';
import DownloadCVButton from './DownloadCVButton';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-brand-600/10 blur-[120px]" />
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full bg-accent-500/8 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-brand-800/15 blur-[100px]" />
        {/* Grid texture */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — text */}
          <div className="order-2 lg:order-1">
            <motion.div {...fadeUp(0.1)} className="mb-6">
              <span className="section-tag">
                <Sparkles size={12} />
                Open to opportunities
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.2)} className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold text-white leading-[1.05] mb-4">
              Hi, I'm{' '}
              <span className="gradient-text block">Hadia Arshad</span>
            </motion.h1>

            <motion.p {...fadeUp(0.3)} className="text-lg sm:text-xl text-brand-300 font-medium mb-5">
              {profile.tagline}
            </motion.p>

            <motion.p {...fadeUp(0.35)} className="text-slate-400 text-base leading-relaxed max-w-lg mb-8">
              {profile.bio}
            </motion.p>

            <motion.div {...fadeUp(0.45)} className="flex items-center gap-2 text-slate-500 text-sm mb-10">
              <MapPin size={14} className="text-brand-400" />
              {profile.location}
            </motion.div>

            <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-3 mb-10">
              <a href="#contact" className="btn-primary">
                <Mail size={15} />
                Get in touch
              </a>
              <DownloadCVButton variant="ghost" />
            </motion.div>

            <motion.div {...fadeUp(0.6)} className="flex items-center gap-4">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-white/10 hover:border-brand-500/50 text-slate-400 hover:text-brand-400 transition-all hover:bg-brand-500/10"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-white/10 hover:border-brand-500/50 text-slate-400 hover:text-brand-400 transition-all hover:bg-brand-500/10"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="p-2.5 rounded-xl border border-white/10 hover:border-brand-500/50 text-slate-400 hover:text-brand-400 transition-all hover:bg-brand-500/10"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <div className="h-px flex-1 bg-white/[0.06]" />
              <span className="text-xs text-slate-600">Let's connect</span>
            </motion.div>
          </div>

          {/* Right — profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow rings */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-500/30 to-accent-500/20 blur-2xl scale-110 animate-pulse-slow" />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-600/20 to-transparent blur-xl scale-105" />

              {/* Image container */}
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-brand-600/20">
                <img
                  src={profile.profileImage}
                  alt="Hadia Arshad"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback placeholder */}
                <div
                  className="hidden absolute inset-0 bg-gradient-to-br from-brand-900 to-brand-950 items-center justify-center"
                  style={{ display: 'none' }}
                >
                  <span className="text-6xl font-display font-bold gradient-text">HA</span>
                </div>
                {/* Overlay gradient at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#090912]/60 to-transparent" />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 glass-card px-3 py-2 flex items-center gap-2 shadow-xl"
              >
                <span className="text-lg">🤖</span>
                <div>
                  <p className="text-[10px] text-slate-400 leading-none">Currently</p>
                  <p className="text-xs font-semibold text-white leading-none mt-0.5">ASQAE @ Dubizzle</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4 glass-card px-3 py-2 flex items-center gap-2 shadow-xl"
              >
                <span className="text-lg">📊</span>
                <div>
                  <p className="text-[10px] text-slate-400 leading-none">Background in</p>
                  <p className="text-xs font-semibold text-white leading-none mt-0.5">Data Science & AI</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-slate-600 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={14} className="text-slate-600" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
