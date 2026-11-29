import { motion } from 'framer-motion';

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Section({ id, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`relative py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-14 max-w-2xl"
        >
          <div className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-gold">
            <span className="h-px w-8 bg-gold/60" />
            {eyebrow}
          </div>
          <h2 className="font-display text-4xl leading-tight text-fg md:text-5xl">{title}</h2>
          {intro && <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{intro}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
