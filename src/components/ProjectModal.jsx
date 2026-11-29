import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [project, onClose]);

  const cs = project?.caseStudy;

  return (
    <AnimatePresence>
      {project && cs && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ y: 40, opacity: 0, rotateX: 8 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-panel sm:rounded-3xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-panel/95 px-6 py-4 backdrop-blur md:px-10">
              <p className="text-xs uppercase tracking-[0.2em] text-gold">Case study</p>
              <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted hover:text-fg">
                <X size={16} />
              </button>
            </div>
            <div className="px-6 py-8 md:px-10 md:py-10">
              <h3 className="font-display text-3xl text-fg md:text-4xl">{project.title}</h3>
              <p className="mt-2 text-muted">{project.subCategory}</p>
              <p className="mt-6 leading-relaxed text-fg/85">{cs.overview}</p>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-line p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">The problem</p>
                  <p className="mt-3 text-sm leading-relaxed text-fg/85">{cs.problem}</p>
                </div>
                <div className="rounded-2xl border border-gold/25 bg-gold/[0.04] p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-gold">The solution</p>
                  <p className="mt-3 text-sm leading-relaxed text-fg/85">{cs.solution}</p>
                </div>
              </div>

              <h4 className="mt-10 mb-4 font-display text-xl text-fg">Key features</h4>
              <div className="grid gap-3 sm:grid-cols-2">
                {cs.features.map((f) => (
                  <div key={f.name} className="rounded-xl border border-line p-4">
                    <p className="text-sm font-medium text-fg">{f.name}</p>
                    <p className="mt-1 text-sm text-muted">{f.desc}</p>
                  </div>
                ))}
              </div>

              <h4 className="mt-10 mb-3 font-display text-xl text-fg">How it was built</h4>
              <p className="text-sm leading-relaxed text-muted">{cs.development}</p>

              {cs.challenges?.length > 0 && (
                <>
                  <h4 className="mt-10 mb-3 font-display text-xl text-fg">Challenges</h4>
                  <ul className="space-y-2">
                    {cs.challenges.map((c) => (
                      <li key={c} className="flex gap-3 text-sm text-muted"><span className="text-gold">—</span>{c}</li>
                    ))}
                  </ul>
                </>
              )}

              <div className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6">
                {cs.technologies.map((t) => (
                  <span key={t} className="rounded-md bg-white/[0.05] px-2.5 py-1 font-mono text-xs text-fg/75">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
