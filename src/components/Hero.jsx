import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, MapPin } from 'lucide-react';
import { PROFILE } from '../config/profile';
import { Socials } from './Socials';
import portrait from '../assets/images/portrait-formal.webp';

const HeroScene = lazy(() => import('./HeroScene').then((m) => ({ default: m.HeroScene })));
const ease = [0.22, 1, 0.36, 1];

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % PROFILE.roles.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="noise relative flex min-h-[100svh] items-center overflow-hidden pt-20 pb-12 md:pt-24 md:pb-16">
      <div className="grid-fade absolute inset-0" />
      <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gold/[0.07] blur-[120px]" />
      <div className="absolute -bottom-40 right-0 h-[400px] w-[500px] rounded-full bg-steel/[0.08] blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 text-xs text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {PROFILE.statusBadge}
            <span className="text-line">|</span>
            <MapPin size={12} /> {PROFILE.location}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="mb-3 text-sm uppercase tracking-[0.3em] text-muted"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="font-display text-5xl leading-[1.05] font-semibold text-fg sm:text-6xl lg:text-7xl"
          >
            {PROFILE.firstName}
            <br />
            <span className="text-gold-gradient">{PROFILE.lastName}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 flex h-8 items-center gap-3 text-lg text-fg/90 md:text-xl"
          >
            <span className="h-px w-10 bg-gold" />
            <AnimatePresence mode="wait">
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                {PROFILE.roles[i]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            {PROFILE.headline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease }}
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:bg-gold-soft hover:shadow-[0_10px_40px_-10px_rgba(201,164,106,0.7)]"
            >
              View my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            {PROFILE.resume ? (
              <a
                href={PROFILE.resume}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-medium text-fg transition-colors hover:border-gold/60 hover:text-gold"
              >
                <Download size={16} /> Download résumé
              </a>
            ) : (
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-medium text-fg transition-colors hover:border-gold/60 hover:text-gold"
              >
                Get in touch
              </a>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-10"
          >
            <Socials />
          </motion.div>
        </div>

        {/* Portrait inside a live 3D scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          className="relative order-1 mx-auto mb-6 aspect-square w-full max-w-[300px] sm:max-w-[440px] lg:mb-0 lg:order-2 lg:max-w-[520px]"
        >
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
          <div className="absolute inset-[22%] rounded-full">
            <div className="animate-spin-slow absolute -inset-3 rounded-full border border-dashed border-gold/30" />
            <div className="absolute inset-0 overflow-hidden rounded-full border border-gold/40 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),0_0_0_8px_rgba(7,11,20,0.9)]">
              <img
                src={portrait}
                alt={`Portrait of ${PROFILE.name}`}
                className="h-full w-full scale-[1.04] object-cover"
                fetchPriority="high"
              />
            </div>
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-panel/90 px-4 py-2 text-xs text-fg shadow-xl backdrop-blur lg:-right-10 lg:bottom-[6%] lg:left-auto lg:translate-x-0">
              <span className="text-gold">●</span> Software Developer · Absolute Motion
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted md:flex"
      >
        Scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown size={14} />
        </motion.span>
      </a>
    </section>
  );
}
