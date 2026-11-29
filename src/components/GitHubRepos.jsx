import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { GITHUB_REPOS } from '../data/github';
import { PROFILE } from '../config/profile';
import { Section } from './Section';
import { GithubIcon } from './Icons';

const LANG_COLOR = { Python: '#3572A5', TypeScript: '#3178c6', JavaScript: '#f1e05a', PHP: '#4F5D95', HTML: '#e34c26' };

export function GitHubRepos() {
  const base = `https://github.com/${PROFILE.githubUsername}`;
  const [showAll, setShowAll] = useState(false);
  return (
    <Section
      id="github"
      eyebrow="Open source"
      title="More on GitHub."
      intro="ERPs, portals, developer tools and experiments — many of them deployed and live."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GITHUB_REPOS.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
            className={`card group flex-col p-5 transition-all hover:-translate-y-1 hover:border-gold/30 sm:p-6 ${i >= 6 && !showAll ? 'hidden sm:flex' : 'flex'}`}
          >
            <div className="flex items-start justify-between gap-3">
              <GithubIcon className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-gold" />
              {r.live && (
                <span className="rounded-full border border-emerald-400/30 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-emerald-300">Live</span>
              )}
            </div>
            <h3 className="mt-4 text-lg font-medium text-fg">{r.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{r.desc}</p>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <span className="flex items-center gap-2 font-mono text-xs text-fg/70">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: LANG_COLOR[r.language] ?? '#8b949e' }} />
                {r.language}
              </span>
              <span className="flex items-center gap-4 text-sm">
                {r.live && (
                  <a href={r.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-gold" aria-label={`${r.title} live site`}>
                    Live <ExternalLink size={13} />
                  </a>
                )}
                <a href={`${base}/${r.name}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-gold" aria-label={`${r.title} source code`}>
                  Code <ArrowUpRight size={14} />
                </a>
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {!showAll && GITHUB_REPOS.length > 6 && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-5 w-full rounded-full border border-line py-3.5 text-sm font-medium text-fg transition-colors hover:border-gold/60 hover:text-gold sm:hidden"
        >
          Show {GITHUB_REPOS.length - 6} more projects
        </button>
      )}

      <a
        href={base}
        target="_blank"
        rel="noreferrer"
        className="card group mt-8 flex flex-col items-start justify-between gap-5 p-6 md:mt-10 md:gap-6 md:p-8 transition-colors hover:border-gold/40 md:flex-row md:items-center md:p-10"
      >
        <div className="flex items-center gap-5">
          <GithubIcon className="h-10 w-10 text-fg" />
          <div>
            <p className="font-display text-2xl text-fg">See all repositories</p>
            <p className="mt-1 text-sm text-muted">30+ public repositories and ongoing work.</p>
          </div>
        </div>
        <span className="rounded-full border border-gold/60 px-6 py-3 text-sm font-medium text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
          @{PROFILE.githubUsername}
        </span>
      </a>
    </Section>
  );
}
