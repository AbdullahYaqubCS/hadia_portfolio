import { Download, CheckCircle2, Loader, AlertCircle } from 'lucide-react';
import { useDownloadCV } from '../hooks/useDownloadCV';

const states = {
  idle: {
    icon: Download,
    label: 'Download CV',
    spin: false,
  },
  loading: {
    icon: Loader,
    label: 'Downloading…',
    spin: true,
  },
  done: {
    icon: CheckCircle2,
    label: 'Downloaded!',
    spin: false,
  },
  error: {
    icon: AlertCircle,
    label: 'Opening…',
    spin: false,
  },
};

export default function DownloadCVButton({ variant = 'ghost', className = '', size = 'md' }) {
  const { download, status } = useDownloadCV();
  const { icon: Icon, label, spin } = states[status] ?? states.idle;

  const base =
    variant === 'primary'
      ? 'btn-primary'
      : variant === 'navbar'
      ? 'inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs transition-all duration-200 shadow-md shadow-brand-600/20 hover:shadow-brand-500/35'
      : 'btn-ghost';

  const doneStyle =
    status === 'done'
      ? 'border-emerald-500/50 text-emerald-400 hover:border-emerald-500/50 hover:text-emerald-400'
      : '';

  return (
    <button
      onClick={download}
      disabled={status === 'loading'}
      aria-label="Download CV"
      className={`${base} ${doneStyle} ${className} disabled:opacity-70 disabled:cursor-not-allowed`}
    >
      <Icon
        size={size === 'sm' ? 13 : 15}
        className={spin ? 'animate-spin' : status === 'done' ? 'text-emerald-400' : ''}
      />
      {label}
    </button>
  );
}
