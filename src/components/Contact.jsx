import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../config/profile';
import { SOCIAL_LINKS } from './Socials';
import { Section, fadeUp } from './Section';
import { TiltCard } from './TiltCard';
import portrait from '../assets/images/portrait-formal.webp';


export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let's build something <span className="text-gold-gradient">meaningful</span> together.</>}
      intro="Whether it's a full-time role, a freelance project or a quick question — my inbox is open. The fastest way to reach me is through the channels below."
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex min-w-0 flex-col gap-3 md:gap-4">
          {SOCIAL_LINKS.map(({ key, label, href, Icon, display }) => (
            <a
              key={key}
              href={href}
              target={key === 'email' ? undefined : '_blank'}
              rel="noreferrer"
              className="card group flex items-center gap-4 p-4 transition-all hover:border-gold/40 md:gap-5 md:p-6"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border md:h-14 md:w-14 md:rounded-2xl border-line text-fg transition-colors group-hover:border-gold/50 group-hover:text-gold">
                <Icon className="h-5 w-5 md:h-6 md:w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] uppercase tracking-[0.2em] text-muted">{label}</span>
                <span className="mt-0.5 block truncate text-sm text-fg min-[400px]:text-[15px] md:text-lg">{display}</span>
              </span>
              <ArrowUpRight size={20} className="hidden shrink-0 sm:block text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
            </a>
          ))}
          <div className="card mt-2 p-5 md:p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-gold">Currently open to</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {['Software Developer roles', 'Full Stack / Backend roles', 'Python & PHP development', 'IoT & automation projects'].map((t) => (
                <li key={t} className="flex items-center gap-3 text-fg/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted">Based in {PROFILE.location} · Mumbai or remote.</p>
              {PROFILE.resume && (
                <a href={PROFILE.resume} download className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ink hover:bg-gold-soft">
                  <Download size={15} /> Résumé (PDF)
                </a>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="hidden min-w-0 lg:block">
          <TiltCard className="card flex h-full flex-col items-center justify-center overflow-hidden px-8 py-12 text-center">
            <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative" style={{ transform: 'translateZ(50px)' }}>
              <div className="animate-spin-slow absolute -inset-3 rounded-full border border-dashed border-gold/30" />
              <img src={portrait} alt={PROFILE.name} loading="lazy" className="h-48 w-48 rounded-full border border-gold/40 object-cover shadow-[0_0_0_6px_rgba(7,11,20,0.9)] md:h-56 md:w-56" />
            </div>
            <div style={{ transform: 'translateZ(30px)' }}>
              <p className="mt-8 font-display text-2xl text-fg">{PROFILE.name}</p>
              <p className="mt-1 text-sm text-gold">{PROFILE.role}</p>
              <p className="mt-4 text-sm text-muted">{PROFILE.currentRole}</p>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </Section>
  );
}
