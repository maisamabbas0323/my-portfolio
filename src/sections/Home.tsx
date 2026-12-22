import { SocialDock } from '../components/SocialDock';
import { IconArrowUpRight, IconArrowRight, IconMapPin } from '../components/icons';
import { SITE } from '../data/content';

export function Home() {
  return (
    <section id="home" className="container hero" aria-label="Introduction">
      <div className="intro">
        <p className="availability">Open to opportunities</p>
        <h1>
          Maisam
          <br />
          Abbas<span>.</span>
        </h1>
        <p className="role">{SITE.role} &amp; Builder</p>
      </div>
      <div className="summary">
        <p>
          I build intelligent systems, developer tools and modern web platforms — working at the
          intersection of software engineering, cloud systems and practical AI applications.
        </p>
        <div className="actions">
          <a className="btn solid" href="#works">
            See my work <IconArrowRight size={17} />
          </a>
          <a className="btn" href={SITE.resumeUrl} target="_blank" rel="noopener noreferrer">
            View resume <IconArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <figure>
        <img
          src="./maisam.webp"
          srcSet="./maisam-small.webp 640w, ./maisam.webp 960w"
          sizes="(max-width: 610px) 89vw, (max-width: 767px) 544px, (max-width: 991px) 38vw, min(35vw, 451px)"
          alt="Portrait of Maisam Abbas"
          width="960"
          height="960"
          fetchPriority="high"
        />
        <figcaption>
          <span>
            <IconMapPin size={16} />
            {SITE.location}
          </span>
          <SocialDock size={18} />
        </figcaption>
      </figure>
    </section>
  );
}
