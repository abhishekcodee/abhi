import { motion } from 'framer-motion';
import { PROFILE } from '../config/profile';
import { Section, fadeUp } from './Section';
import { TiltCard } from './TiltCard';
import workPhoto from '../assets/images/portrait-work.webp';

export function About() {
  return (
    <Section id="about" eyebrow="About me" title={<>Engineering with <em className="text-gold-gradient not-italic">purpose</em> and precision.</>}>
      <div className="grid grid-cols-1 items-center gap-10 md:gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative mx-auto w-full max-w-[calc(100%-24px)] sm:max-w-sm">
          <div className="absolute -inset-4 -z-10 hidden rounded-[2rem] sm:block border border-gold/20" style={{ transform: 'translate(18px, 18px)' }} />
          <TiltCard className="overflow-hidden rounded-[1.75rem] border border-line">
            <img src={workPhoto} alt={`${PROFILE.name} at work`} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-6 pt-20" style={{ transform: 'translateZ(40px)' }}>
              <p className="font-display text-2xl text-fg">{PROFILE.name}</p>
              <p className="text-sm text-gold">{PROFILE.role}</p>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {PROFILE.about.map((p, i) => (
            <p key={i} className={`leading-relaxed text-muted ${i === 0 ? 'text-[17px] text-fg/90 md:text-xl' : 'mt-5 text-[15px] md:text-lg'}`}>
              {p}
            </p>
          ))}

          <dl className="mt-8 grid grid-cols-2 md:mt-10 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {PROFILE.facts.map((f) => (
              <div key={f.label} className="bg-ink p-4 md:p-5">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted">{f.label}</dt>
                <dd className="mt-2 font-medium text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-2">
            {PROFILE.focusAreas.map((a) => (
              <span key={a} className="rounded-full border border-line px-4 py-1.5 text-sm text-fg/80">{a}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
