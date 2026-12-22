import { SectionHead } from '../components/SectionHead';
import { IconArrowUpRight } from '../components/icons';
import { SITE } from '../data/content';

export function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container resume">
        <SectionHead
          eyebrow="Resume"
          title="My background"
          sub="A one-page overview of my education, software engineering work and AI projects."
        />
        <div>
          <a className="btn solid" href={SITE.resumeUrl} target="_blank" rel="noopener noreferrer">
            View resume <IconArrowUpRight size={16} />
          </a>
          <p>PDF · Opens in a new tab</p>
        </div>
      </div>
    </section>
  );
}
