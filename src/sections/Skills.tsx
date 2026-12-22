import { useState } from 'react';
import { SectionHead } from '../components/SectionHead';
import { SKILL_CATEGORIES } from '../data/content';
export function Skills() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
  const active = SKILL_CATEGORIES.find((c) => c.id === activeId) ?? SKILL_CATEGORIES[0];
  const ActiveIcon = active.icon;
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHead eyebrow="Skills" title="Technical skills" />
        <div className="skills__grid">
          <div
            className="skills__cats"
            role="tablist"
            aria-label="Skill disciplines"
            aria-orientation="vertical"
          >
            {SKILL_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="discipline"
                  tabIndex={isActive ? 0 : -1}
                  onKeyDown={(event) => {
                    const count = SKILL_CATEGORIES.length;
                    const index = SKILL_CATEGORIES.indexOf(cat);
                    const keys: Record<string, number> = {
                      ArrowUp: (index + count - 1) % count,
                      ArrowDown: (index + 1) % count,
                      Home: 0,
                      End: count - 1,
                    };
                    if (!(event.key in keys)) return;
                    event.preventDefault();
                    const next = SKILL_CATEGORIES[keys[event.key]];
                    setActiveId(next.id);
                    document.getElementById('tab-' + next.id)?.focus();
                  }}
                  id={`tab-${cat.id}`}
                  className={`skills__cat${isActive ? ' skills__cat--active' : ''}`}
                  onClick={() => setActiveId(cat.id)}
                >
                  <span className="glyph">
                    <Icon size={17} />
                  </span>
                  <span className="skills__cat-label">{cat.label}</span>
                </button>
              );
            })}
          </div>
          <div
            className="skills__panel"
            role="tabpanel"
            id="discipline"
            tabIndex={0}
            aria-labelledby={`tab-${active.id}`}
            key={active.id}
          >
            <span className="skills__title">
              <span className="glyph">
                <ActiveIcon size={15} />
              </span>
              {active.label}
            </span>
            <div className="skills__nodes">
              {active.nodes.map((node) => {
                const NodeIcon = node.icon;
                return (
                  <div key={node.name} className="skill-node">
                    <span className="tile">
                      <NodeIcon size={17} />
                    </span>
                    <div>
                      <span className="skill-node__name">{node.name}</span>
                      <span className="skill-node__tag">{node.tag}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
