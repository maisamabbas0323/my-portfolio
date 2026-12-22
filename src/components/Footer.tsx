import { useState } from 'react';
import { IconArrowUp } from './icons';
import { NAV_ITEMS, SITE } from '../data/content';
import { SocialDock } from './SocialDock';

export function Footer() {
  const [feedback, setFeedback] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setFeedback('Email address copied');
    } catch {
      setFeedback('Select the address above to copy it manually.');
    }
  }

  return (
    <footer className="container">
      <div className="closing">
        <div>
          <h2>Get in touch</h2>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <div className="contact-tools">
            <button type="button" onClick={copyEmail}>
              Copy email
            </button>
            <SocialDock />
          </div>
          <p className="feedback" role="status">
            {feedback}
          </p>
        </div>
        <nav aria-label="Footer">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="credit">
        © {new Date().getFullYear()} {SITE.name}
        <a href="#home">
          Back to top <IconArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
