import { Mail, Linkedin, Github, Heart } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.05] py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">

        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <a href="#hero" className="font-display text-xl font-bold gradient-text">HA.</a>
          <span className="hidden sm:inline text-white/10">|</span>
          <p className="text-xs text-slate-600">
            © {year} Hadia Arshad · Built with React &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="p-2.5 rounded-xl border border-white/[0.07] text-slate-600 hover:text-brand-400 hover:border-brand-500/40 transition-all"
            aria-label="Email"
          >
            <Mail size={15} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl border border-white/[0.07] text-slate-600 hover:text-brand-400 hover:border-brand-500/40 transition-all"
            aria-label="LinkedIn"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl border border-white/[0.07] text-slate-600 hover:text-brand-400 hover:border-brand-500/40 transition-all"
            aria-label="GitHub"
          >
            <Github size={15} />
          </a>
        </div>

        <p className="flex items-center gap-1 text-xs text-slate-700">
          Made with <Heart size={11} className="text-brand-500 fill-brand-500" /> in Lahore
        </p>
      </div>
    </footer>
  );
}
