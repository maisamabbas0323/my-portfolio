import { SectionHead } from '../components/SectionHead';
import { EDUCATION, percentage } from '../data/content';
export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHead eyebrow="Education" title="Academic background" />
        <div className="timeline">
          {EDUCATION.map((item) => {
            const Icon = item.icon;
            return (
              <div className="timeline__item" key={item.id}>
                <div className="timeline__node" aria-hidden="true">
                  <Icon size={19} />
                </div>
                <div className="edu-card">
                  <div className="edu-card__head">
                    <div>
                      <div className="stat-strip" style={{ marginBottom: 6 }}>
                        {item.stream}
                      </div>
                      <h3 className="edu-card__degree">{item.degree}</h3>
                    </div>
                  </div>
                  <p className="edu-card__school">{item.school}</p>
                  <div className="edu-card__marks" role="list">
                    <div className="marks-cell" role="listitem">
                      <span className="marks-cell__label">Obtained</span>
                      <span className="marks-cell__value">
                        {item.marks}
                        <small> / {item.total}</small>
                      </span>
                    </div>
                    <div className="marks-cell" role="listitem">
                      <span className="marks-cell__label">Percentage</span>
                      <span className="marks-cell__value">
                        {percentage(item.marks, item.total)}
                      </span>
                    </div>
                    <div className="marks-cell" role="listitem">
                      <span className="marks-cell__label">Grade</span>
                      <span className="marks-cell__value">{item.grade}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
