import { useState } from 'react';
import { SectionHead } from '../components/SectionHead';
import { IconArrowUpRight, IconFork, IconSearch, IconStar } from '../components/icons';
import cover from '../assets/ghost-reel.svg';
import { FEATURED_PROJECT, SITE } from '../data/content';
import { compact, langColor, timeAgo, useGitHubRepos, type GitHubRepo } from '../hooks';

function FeaturedProject() {
  const { name, url, description, detail, language } = FEATURED_PROJECT;
  return (
    <article className="feature">
      <img src={cover} width="840" height="480" loading="lazy" alt="" />
      <div>
        <p className="feature-label">Mobile development · {language}</p>
        <h3>{name}</h3>
        <p>{description}</p>
        <p>{detail}</p>
        <a className="btn" href={url} target="_blank" rel="noopener noreferrer">
          Explore {name} on GitHub <IconArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}

function Project({ repo }: { repo: GitHubRepo }) {
  const homepage = repo.homepage?.trim();
  return (
    <article className="project">
      <div>
        <h3>
          <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
            {repo.name}
          </a>
        </h3>
        <div className="metadata">
          {repo.language && (
            <span>
              <i style={{ backgroundColor: langColor(repo.language) }} />
              {repo.language}
            </span>
          )}
          <span aria-label={`${repo.stargazers_count} stars`} role="img">
            <IconStar size={14} />
            {compact(repo.stargazers_count)}
          </span>
          <span aria-label={`${repo.forks_count} forks`} role="img">
            <IconFork size={14} />
            {compact(repo.forks_count)}
          </span>
        </div>
      </div>
      <div>
        {repo.description && <p>{repo.description.replace(/\*\*([^*]+)\*\*/g, '$1')}</p>}
        <time dateTime={repo.updated_at}>Updated {timeAgo(repo.updated_at)}</time>
      </div>
      <div className="links">
        {homepage && /^https?:\/\//i.test(homepage) && (
          <a
            href={homepage}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Website for ${repo.name}`}
          >
            Website <IconArrowUpRight size={15} />
          </a>
        )}
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub for ${repo.name}`}
        >
          GitHub <IconArrowUpRight size={15} />
        </a>
      </div>
    </article>
  );
}

export function Works() {
  const { status, repos, error, retry } = useGitHubRepos(SITE.githubUser);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(5);
  const term = query.trim().toLowerCase();
  const filtered = repos.filter((repo) =>
    [
      repo.name,
      repo.description,
      repo.language,
      repo.html_url === FEATURED_PROJECT.url ? FEATURED_PROJECT.name : null,
    ].some((value) => value?.toLowerCase().includes(term)),
  );

  return (
    <section id="works" className="section">
      <div className="container">
        <SectionHead eyebrow="Projects" title="Selected work" />
        <FeaturedProject />
        <div className="toolbar">
          <h3>Repository index</h3>
          <label className="search">
            <IconSearch size={18} />
            <input
              type="search"
              placeholder="Search projects"
              aria-label="Search projects by name, description or language"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setLimit(5);
              }}
            />
          </label>
        </div>
        <div role="status">
          {status === 'loading' && <p className="state">Loading projects from GitHub…</p>}
          {status === 'error' && (
            <div className="state">
              {error} <button onClick={retry}>Try again</button>
            </div>
          )}
          {status === 'empty' && <p className="state">No public repositories available.</p>}
          {status === 'ready' &&
            (filtered.length ? (
              <p className="results">
                Showing {Math.min(limit, filtered.length)} of {filtered.length} repositories ·
                Recently updated first
              </p>
            ) : (
              <div className="state">
                No matching projects. <button onClick={() => setQuery('')}>Clear filter</button>
              </div>
            ))}
        </div>
        {filtered.slice(0, limit).map((repo) => (
          <Project key={repo.id} repo={repo} />
        ))}
        <div className="more">
          {filtered.length > limit && (
            <button className="btn" onClick={() => setLimit(limit + 5)}>
              Show more ({filtered.length - limit})
            </button>
          )}
          <a href={SITE.github} target="_blank" rel="noopener noreferrer">
            All repositories on GitHub <IconArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
