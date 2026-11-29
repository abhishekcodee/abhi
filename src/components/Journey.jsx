import { motion } from 'framer-motion';
import { DEVELOPMENT_JOURNEY } from '../data/experience';
import { PROJECT_LIFECYCLE } from '../data/projects';
import { Section } from './Section';

export function Journey() {
  return (
    <Section id="journey" eyebrow="Journey" title="What I've been building." intro="Hands-on work across full-stack web, learning platforms and automation.">
      <ol className="relative border-l border-line pl-8 md:pl-12">
        {DEVELOPMENT_JOURNEY.map((j, i) => (
          <motion.li
            key={j.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="relative pb-14 last:pb-0"
          >
            <span className="absolute top-1.5 -left-[39px] grid h-4 w-4 place-items-center rounded-full border border-gold bg-ink md:-left-[55px]">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
            <p className="text-xs uppercase tracking-[0.2em] text-gold">{j.category}</p>
            <h3 className="mt-2 font-display text-2xl text-fg md:text-3xl">{j.title}</h3>
            <p className="mt-1 text-sm text-muted">{j.subtitle}</p>
            <p className="mt-4 max-w-3xl leading-relaxed text-fg/80">{j.description}</p>
            <ul className="mt-5 grid max-w-3xl gap-2 sm:grid-cols-2">
              {j.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm text-muted"><span className="text-gold">—</span>{h}</li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>

      <div className="mt-28">
        <h3 className="mb-10 font-display text-2xl text-fg md:text-3xl">How I work</h3>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {PROJECT_LIFECYCLE.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-ink p-6 transition-colors hover:bg-panel"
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
