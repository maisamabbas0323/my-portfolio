import { SOCIALS } from '../data/content';

type SocialDockProps = {
  size?: number;
  label?: string;
  className?: string;
};

export function SocialDock({ size = 20, label, className = '' }: SocialDockProps) {
  return (
    <div className={`social-row ${className}`} role="group" aria-label={label ?? 'Social networks'}>
      {SOCIALS.map((social) => {
        const Icon = social.icon;
        const external = !social.url.startsWith('mailto:');
        return (
          <a
            key={social.id}
            href={social.url}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className="soc"
            title={social.name}
            aria-label={social.name}
          >
            <Icon size={size} />
          </a>
        );
      })}
    </div>
  );
}
