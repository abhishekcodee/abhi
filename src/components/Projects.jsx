import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, Hammer, Lock } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projects';
import { Section } from './Section';
import { TiltCard } from './TiltCard';
import { GithubIcon } from './Icons';
import { ProjectModal } from './ProjectModal';

const STATUS = {
  private: { label: 'Company / private', Icon: Lock },
  development: { label: 'In development', Icon: Hammer },
  github: { label: 'Open source', Icon: GithubIcon },
  live: { label: 'Live', Icon: ExternalLink },
};

function StatusTag({ status }) {
  const s = STATUS[status] ?? STATUS.private;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-[11px] uppercase tracking-wider text-muted">
      <s.Icon className="h-3 w-3" size={12} /> {s.label}
    </span>
  );
}

function FeaturedProject({ p, index, onOpen }) {
  const reverse = index % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 items-center gap-6 md:gap-10 lg:grid-cols-2"
    >
      {/* 3D "device" mock built from the project's real feature list */}
      <div className={`order-2 min-w-0 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
        <TiltCard max={8} className="card overflow-hidden p-0">
          <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="ml-3 truncate font-mono text-xs text-muted">{p.id}</span>
          </div>
          <div className="relative p-5 sm:p-7" style={{ transformStyle: 'preserve-3d' }}>
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-gold/10 blur-3xl" />
            <p className="font-mono text-xs text-gold">// {p.subCategory}</p>
            <div className="mt-5 grid gap-3" style={{ transform: 'translateZ(40px)' }}>
              {p.highlights.slice(0, 5).map((h, hi) => (
                <div key={h} className={`flex items-start gap-3 rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-fg/90 ${hi > 2 ? 'hidden sm:flex' : ''}`}>
                  <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                  {h}
                </div>
              ))}
            </div>
          </div>
        </TiltCard>
      </div>

      <div className={`order-1 min-w-0 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-gold">0{index + 1}</span>
          <span className="h-px w-8 bg-line" />
          <span className="text-xs uppercase tracking-[0.2em] text-muted">{p.category}</span>
          <span className="ml-auto"><StatusTag status={p.status} /></span>
        </div>
        <h3 className="font-display text-[1.75rem] leading-tight text-fg md:text-4xl">{p.title}</h3>
        <p className="mt-4 text-[15px] leading-relaxed text-muted md:mt-5 md:text-base">{p.shortDescription}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.technologies.map((t) => (
            <span key={t} className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-fg/75">{t}</span>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
          {p.caseStudy && (
            <button
              onClick={() => onOpen(p)}
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-gold-soft"
            >
              Read case study <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )}
          {p.liveDemo && (
            <a href={p.liveDemo} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${p.caseStudy ? 'border border-line text-fg hover:border-gold/60 hover:text-gold' : 'bg-gold text-ink hover:bg-gold-soft'}`}>
              Live site <ExternalLink size={14} />
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-gold/60 hover:text-gold">
              <GithubIcon className="h-4 w-4" /> Source
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({ p, index }) {
  const href = p.liveDemo || p.github;
  const Wrapper = href ? 'a' : 'div';
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.06 }}
    >
      <TiltCard max={7} className="card group transition-colors hover:border-gold/30">
        <Wrapper
          {...(href ? { href, target: '_blank', rel: 'noreferrer' } : {})}
          className="flex h-full flex-col p-6 md:p-7"
        >
          <div className="mb-6 flex items-start justify-between">
            <StatusTag status={p.status} />
            {href && <ArrowUpRight size={20} className="text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />}
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold/80">{p.category}</p>
          <h3 className="mt-2 font-display text-2xl text-fg">{p.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.shortDescription}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.technologies.map((t) => (
              <span key={t} className="font-mono text-xs text-fg/60">#{t.toLowerCase().replace(/\s+/g, '')}</span>
            ))}
          </div>
        </Wrapper>
      </TiltCard>
    </motion.div>
  );
}

export function Projects() {
  const [open, setOpen] = useState(null);
  const featured = PROJECTS_DATA.filter((p) => p.featured);
  const others = PROJECTS_DATA.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects built for real users."
      intro="Production systems used by students, employees and administrators — from recruitment portals and HRMS to data dashboards and automation."
    >
      <div className="space-y-20 md:space-y-28">
        {featured.map((p, i) => (
          <FeaturedProject key={p.id} p={p} index={i} onOpen={setOpen} />
        ))}
      </div>

      {others.length > 0 && (
        <>
          <h3 className="mt-20 mb-8 font-display text-2xl text-fg md:mt-32 md:mb-10 md:text-3xl">More projects</h3>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p, i) => <ProjectCard key={p.id} p={p} index={i} />)}
          </div>
        </>
      )}

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
