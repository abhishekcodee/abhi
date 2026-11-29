import { motion } from 'framer-motion';

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Section({ id, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`relative py-16 md:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-10 max-w-2xl md:mb-14"
        >
          <div className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-gold">
            <span className="h-px w-8 bg-gold/60" />
            {eyebrow}
          </div>
          <h2 className="font-display text-[2rem] leading-tight text-fg sm:text-4xl md:text-5xl">{title}</h2>
          {intro && <p className="mt-4 text-[15px] leading-relaxed text-muted md:mt-5 md:text-lg">{intro}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
