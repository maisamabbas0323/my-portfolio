import { SectionHead } from '../components/SectionHead';
import { ABOUT_STORY, CURRENT_FOCUS, FOCUS_LINES, SITE } from '../data/content';
function joinTopics(topics: string[]): string {
  if (topics.length === 0) return '';
  if (topics.length === 1) return topics[0];
  return `${topics.slice(0, -1).join(', ')} and ${topics[topics.length - 1]}`;
}
export function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <SectionHead eyebrow="About" title="Why I build" />
        <div className="about__grid">
          <div className="about__prose">
            <p className="lede">
              <strong>{ABOUT_STORY.lead}</strong>
            </p>
            {ABOUT_STORY.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="about__topics">Right now, that means {joinTopics(CURRENT_FOCUS)}.</p>
          </div>
          <div className="about__side">
            <aside className="field-set" aria-label="Current focus">
              <h3 className="field-set__head">Currently</h3>
              <ul className="focus-list">
                {FOCUS_LINES.map((line) => (
                  <li key={line.t}>
                    <b className="t">{line.t}</b> {line.d}
                  </li>
                ))}
              </ul>
            </aside>
            <div className="about__contact">
              <span>{SITE.location}</span>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
