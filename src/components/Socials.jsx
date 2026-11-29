import { Mail } from 'lucide-react';
import { PROFILE } from '../config/profile';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './Icons';

export const SOCIAL_LINKS = [
  { key: 'linkedin', label: 'LinkedIn', href: PROFILE.socials.linkedin, Icon: LinkedinIcon, display: 'Connect with me' },
  { key: 'github', label: 'GitHub', href: PROFILE.socials.github, Icon: GithubIcon, display: `@${PROFILE.githubUsername}` },
  { key: 'instagram', label: 'Instagram', href: PROFILE.socials.instagram, Icon: InstagramIcon, display: 'Follow along' },
  { key: 'email', label: 'Email', href: PROFILE.email ? `mailto:${PROFILE.email}` : '', Icon: Mail, display: PROFILE.email },
].filter((s) => s.href);

export function Socials({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {SOCIAL_LINKS.map(({ key, label, href, Icon }) => (
        <a
          key={key}
          href={href}
          target={key === 'email' ? undefined : '_blank'}
          rel="noreferrer"
          aria-label={label}
          className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-all hover:-translate-y-0.5 hover:border-gold/60 hover:text-gold"
        >
          <Icon className="h-[18px] w-[18px]" />
        </a>
      ))}
    </div>
  );
}
