import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../config/profile';
import { SOCIAL_LINKS } from './Socials';
import { Section, fadeUp } from './Section';
import { TiltCard } from './TiltCard';
import casualPhoto from '../assets/images/portrait-casual.webp';

const HANDLE = (href) => href.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let's build something <span className="text-gold-gradient">meaningful</span> together.</>}
      intro="Whether it's a full-time role, a freelance project or a quick question — my inbox is open. The fastest way to reach me is through the channels below."
    >
      <div className="grid items-stretch gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-col gap-4">
          {SOCIAL_LINKS.map(({ key, label, href, Icon }) => (
            <a
              key={key}
              href={href}
              target={key === 'email' ? undefined : '_blank'}
              rel="noreferrer"
              className="card group flex items-center gap-5 p-5 transition-all hover:border-gold/40 md:p-6"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line text-fg transition-colors group-hover:border-gold/50 group-hover:text-gold">
                <Icon className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs uppercase tracking-[0.2em] text-muted">{label}</span>
                <span className="mt-1 block truncate text-lg text-fg">{HANDLE(href)}</span>
              </span>
              <ArrowUpRight className="shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
            </a>
          ))}
          <div className="card mt-2 p-6 md:p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-gold">Currently open to</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {['Software Developer roles', 'Full Stack / Backend roles', 'Python & PHP development', 'IoT Developer roles'].map((t) => (
                <li key={t} className="flex items-center gap-3 text-fg/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <p className="text-sm text-muted">Based in {PROFILE.location} · Mumbai or remote.</p>
              {PROFILE.resume && (
                <a href={PROFILE.resume} download className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink hover:bg-gold-soft">
                  <Download size={15} /> Résumé (PDF)
                </a>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mx-auto w-full max-w-xs lg:max-w-none">
          <TiltCard className="overflow-hidden rounded-[1.75rem] border border-line">
            <img src={casualPhoto} alt={`${PROFILE.name}, off the clock`} loading="lazy" className="aspect-[4/5] h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/60 to-transparent p-6 pt-24" style={{ transform: 'translateZ(40px)' }}>
              <p className="font-display text-xl text-fg">Beyond the code</p>
              <p className="text-sm text-muted">Curious, consistent and always learning.</p>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </Section>
  );
}
