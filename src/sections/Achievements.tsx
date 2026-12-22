import { SectionHead } from '../components/SectionHead';
import { IconArrowUpRight, IconFile } from '../components/icons';
import { ACHIEVEMENTS, type Achievement } from '../data/content';
function AchievementCard({ item }: { item: Achievement }) {
  const Icon = item.icon;
  return (
    <article className={`ach-card${item.featured ? ' ach-card--wide' : ''}`}>
      <div className="ach-card__group">
        <span className="ach-card__seal">
          <Icon size={21} />
        </span>
        <div className="ach-card__info">
          <h3 className="ach-card__title">{item.title}</h3>
          <div className="ach-card__meta">
            <span>Certificate of Participation</span>
            <span className="split" aria-hidden="true" />
            <span>{item.kind}</span>
            <span className="split" aria-hidden="true" />
            <span>PDF</span>
          </div>
        </div>
      </div>
      <a
        className="ach-card__view"
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View certificate for ${item.title}`}
      >
        <IconFile size={15} />
        View certificate
        <IconArrowUpRight size={14} />
      </a>
    </article>
  );
}
export function Achievements() {
  return (
    <section id="achievements" className="section section--alt">
      <div className="container">
        <SectionHead eyebrow="Achievements" title="Certificates" />
        <div className="ach-grid">
          {ACHIEVEMENTS.map((item) => (
            <AchievementCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
