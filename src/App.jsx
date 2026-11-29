import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PROFILE } from './config/profile';
import { GithubIcon } from './components/Icons';

function GitHubBand() {
  if (!PROFILE.socials.github) return null;
  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <a
        href={PROFILE.socials.github}
        target="_blank"
        rel="noreferrer"
        className="card group flex flex-col items-start justify-between gap-6 p-8 transition-colors hover:border-gold/40 md:flex-row md:items-center md:p-10"
      >
        <div className="flex items-center gap-5">
          <GithubIcon className="h-10 w-10 text-fg" />
          <div>
            <p className="font-display text-2xl text-fg">Explore the code</p>
            <p className="mt-1 text-sm text-muted">All public repositories and ongoing experiments on GitHub.</p>
          </div>
        </div>
        <span className="rounded-full border border-gold/60 px-6 py-3 text-sm font-medium text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
          @{PROFILE.githubUsername}
        </span>
      </a>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GitHubBand />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
