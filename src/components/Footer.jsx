import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../config/profile';
import { Socials } from './Socials';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row md:px-8">
        <div className="text-center md:text-left">
          <p className="font-display text-lg text-fg">{PROFILE.name}</p>
          <p className="mt-1 text-sm text-muted">© {new Date().getFullYear()} · {PROFILE.role}</p>
        </div>
        <Socials />
        <a href="#top" className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold">
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}
