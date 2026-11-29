import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/experience';
import { PROJECT_LIFECYCLE } from '../data/projects';
import { Section } from './Section';

export function Journey() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've been building." intro="Industry experience shipping internal tools, HR systems and IoT solutions.">
      <ol className="relative border-l border-line pl-6 md:pl-12">
        {EXPERIENCE.map((j, i) => (
          <motion.li
            key={j.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="relative pb-12 last:pb-0 md:pb-14"
          >
            <span className="absolute top-1.5 -left-[33px] grid h-4 w-4 place-items-center rounded-full border border-gold bg-ink md:-left-[55px]">
              <span className={`h-1.5 w-1.5 rounded-full bg-gold ${j.current ? 'animate-pulse' : ''}`} />
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display text-2xl text-fg md:text-3xl">{j.title}</h3>
              <p className="font-mono text-sm text-gold">{j.period}</p>
            </div>
            <p className="mt-1 flex items-center gap-2 text-muted"><Briefcase size={14} /> {j.company}</p>
            <ul className="mt-5 max-w-3xl space-y-3">
              {j.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-fg/80 md:text-base"><span className="text-gold">—</span>{h}</li>
              ))}
            </ul>
            {j.technologies.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {j.technologies.map((t) => (
                  <span key={t} className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-fg/75">{t}</span>
                ))}
              </div>
            )}
          </motion.li>
        ))}
      </ol>

      <div className="mt-16 md:mt-24">
        <h3 className="mb-8 flex items-center gap-3 font-display text-2xl text-fg md:text-3xl">
          <GraduationCap className="text-gold" /> Education
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {EDUCATION.map((e, i) => (
            <motion.div
              key={e.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`card p-6 ${i === 0 ? 'border-gold/30 md:col-span-3 lg:col-span-1' : ''}`}
            >
              <p className="font-mono text-sm text-gold">{e.detail}</p>
              <p className="mt-3 text-lg font-medium text-fg">{e.degree}</p>
              <p className="mt-1 text-sm text-muted">{e.school}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-16 md:mt-24">
        <h3 className="mb-10 font-display text-2xl text-fg md:text-3xl">How I work</h3>
        <p className="-mt-6 mb-5 text-xs text-muted sm:hidden">Swipe →</p>
        <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:rounded-2xl sm:border sm:border-line sm:bg-line sm:px-0 sm:pb-0 lg:grid-cols-5">
          {PROJECT_LIFECYCLE.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group w-[78%] shrink-0 snap-start rounded-2xl border border-line bg-ink p-6 transition-colors hover:bg-panel sm:w-auto sm:rounded-none sm:border-0"
            >
              <p className="font-display text-4xl text-gold/40 transition-colors group-hover:text-gold">{s.step}</p>
              <p className="mt-4 text-sm font-medium text-fg">{s.phase}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
