import { useLanguage } from '../i18n.jsx';

export default function HowIWork() {
  const { t } = useLanguage();
  return (
    <section id="how" className="section">
      <div className="section__intro" data-reveal>
        <h2>{t.how.title}</h2>
        <p className="muted">{t.how.intro}</p>
      </div>
      <div className="grid-2">
        {t.workflows.map((w, wi) => (
          <article
            key={w.id}
            className="card workflow"
            data-reveal
            style={{ '--delay': `${(wi % 2) * 120}ms` }}
          >
            <span className="eyebrow">{w.tag}</span>
            <h3>{w.title}</h3>
            <ol className="steps">
              {w.steps.map((s, i) => (
                <li key={i} style={{ '--step': i }}>
                  <span className="step-num" aria-hidden="true">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
            <p className="small">{w.tools}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
