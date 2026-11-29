import { motion } from 'framer-motion';
import { Code2, Cpu, Database, GraduationCap, Layout, ShieldCheck, Wrench } from 'lucide-react';
import { SKILLS_CATEGORIES } from '../data/skills';
import { Section } from './Section';
import { TiltCard } from './TiltCard';

const ICONS = { Code2, Cpu, Database, GraduationCap, Layout, ShieldCheck, Wrench };

export function Skills() {
  const all = SKILLS_CATEGORIES.flatMap((c) => c.skills.map((s) => s.name));
  return (
    <Section
      id="skills"
      eyebrow="Expertise"
      title="Tools I use to build dependable software."
      intro="A practical stack chosen for shipping real products — from database schema to the final pixel."
    >
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {SKILLS_CATEGORIES.map((cat, idx) => {
          const Icon = ICONS[cat.icon] ?? Code2;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
            >
              <TiltCard max={6} className="card p-5 transition-colors hover:border-gold/30 sm:p-7">
                <div className="mb-4 flex items-center justify-between sm:mb-6" style={{ transform: 'translateZ(30px)' }}>
                  <span className="grid h-10 w-10 place-items-center rounded-xl sm:h-12 sm:w-12 border border-gold/30 bg-gold/[0.06] text-gold">
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                </div>
                <h3 className="mb-4 font-display text-xl text-fg sm:mb-5">{cat.title}</h3>
                <div className="flex flex-wrap gap-2 sm:hidden">
                  {cat.skills.map((s) => (
                    <span key={s.name} className="rounded-full border border-line px-3 py-1 text-sm text-fg/85">{s.name}</span>
                  ))}
                </div>
                <ul className="hidden space-y-4 sm:block">
                  {cat.skills.map((s) => (
                    <li key={s.name}>
                      <p className="text-sm font-medium text-fg">{s.name}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">{s.desc}</p>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>

      <div className="relative mt-12 overflow-hidden md:mt-16 border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {[...all, ...all].map((s, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-xl text-fg/40">
              {s} <span className="text-gold/60">✦</span>
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
