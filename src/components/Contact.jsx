import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Mail, Linkedin, Github, MapPin, Send, ArrowRight, CheckCircle2 } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Contact() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Build mailto link with form content
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-28 relative" ref={ref}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-brand-600/8 blur-[140px]" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-accent-500/5 blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4">Contact</span>
          <h2 className="section-heading mt-4">
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p className="text-slate-500 text-sm mt-3 max-w-md mx-auto">
            Open to full-time roles, freelance projects, and interesting collaborations. I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="glass-card p-8 mb-6">
              <h3 className="text-base font-semibold text-white mb-6">Reach me directly</h3>
              <div className="space-y-5">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-600/15 flex items-center justify-center shrink-0 group-hover:bg-brand-600/25 transition-colors">
                    <Mail size={16} className="text-brand-400" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-600 uppercase tracking-wide mb-0.5">Email</p>
                    <p className="text-sm text-slate-300 group-hover:text-brand-300 transition-colors">{profile.email}</p>
                  </div>
                  <ArrowRight size={14} className="text-slate-700 group-hover:text-brand-400 ml-auto transition-all group-hover:translate-x-1" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-600/15 flex items-center justify-center shrink-0 group-hover:bg-brand-600/25 transition-colors">
                    <Linkedin size={16} className="text-brand-400" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-600 uppercase tracking-wide mb-0.5">LinkedIn</p>
                    <p className="text-sm text-slate-300 group-hover:text-brand-300 transition-colors">Hadia Arshad</p>
                  </div>
                  <ArrowRight size={14} className="text-slate-700 group-hover:text-brand-400 ml-auto transition-all group-hover:translate-x-1" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-600/15 flex items-center justify-center shrink-0 group-hover:bg-brand-600/25 transition-colors">
                    <Github size={16} className="text-brand-400" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-600 uppercase tracking-wide mb-0.5">GitHub</p>
                    <p className="text-sm text-slate-300 group-hover:text-brand-300 transition-colors">@hadiaarshad</p>
                  </div>
                  <ArrowRight size={14} className="text-slate-700 group-hover:text-brand-400 ml-auto transition-all group-hover:translate-x-1" />
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-600/15 flex items-center justify-center shrink-0">
                    <MapPin size={16} className="text-brand-400" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-600 uppercase tracking-wide mb-0.5">Location</p>
                    <p className="text-sm text-slate-300">{profile.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-medium text-slate-400">Available for new opportunities</span>
              </div>
              <p className="text-xs text-slate-600">
                Currently open to full-time roles in QA Engineering, Data Science, and AI. Remote or Lahore-based.
              </p>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <h3 className="text-base font-semibold text-white mb-6">Send a message</h3>

              <div>
                <label className="text-xs text-slate-500 uppercase tracking-wide block mb-1.5">Your name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500/50 focus:bg-white/[0.06] transition-all"
                  placeholder="Hadia Arshad"
                />
              </div>

              <div>
                <label className="text-xs text-slate-500 uppercase tracking-wide block mb-1.5">Email address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500/50 focus:bg-white/[0.06] transition-all"
                  placeholder="hello@example.com"
                />
              </div>

              <div>
                <label className="text-xs text-slate-500 uppercase tracking-wide block mb-1.5">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500/50 focus:bg-white/[0.06] transition-all resize-none"
                  placeholder="Tell me about your project, opportunity, or just say hi..."
                />
              </div>

              <button type="submit" className="btn-primary w-full justify-center">
                {sent ? (
                  <>
                    <CheckCircle2 size={15} />
                    Opening your email client...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
