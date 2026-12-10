import { useLanguage } from '../i18n.jsx';
import { caseStudies } from '../caseStudies.js';

function Block({ label, children }) {
  return (
    <section className="cs-block">
      <h2 className="cs-label">{label}</h2>
      {children}
    </section>
  );
}

function List({ items, ordered = false }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className={ordered ? 'cs-steps' : 'cs-list'}>
      {items.map((item, i) => (
        <li key={i}>
          {ordered && <span className="step-num" aria-hidden="true">{i + 1}</span>}
          <span>{item}</span>
        </li>
      ))}
    </Tag>
  );
}

export default function CaseStudy({ slug }) {
  const { lang } = useLanguage();
  const set = caseStudies[lang];
  const cs = set.bySlug[slug];
  const ui = set.ui;

  if (!cs) {
    return (
      <main className="case">
        <a href="#work" className="strong-link">{ui.back}</a>
      </main>
    );
  }

  const [heroImage, ...moreImages] = cs.images;
  const [heroAlt, ...moreAlts] = cs.imageAlts;

  return (
    <main className="case intro-anim">
      <a href="#work" className="strong-link cs-back">{ui.back}</a>

      <header className="cs-header">
        <span className="eyebrow">{cs.eyebrow}</span>
        <h1>{cs.title}</h1>
        <p className="cs-question">{cs.question}</p>
      </header>

      <figure className="card cs-figure">
        <img src={heroImage} alt={heroAlt} />
      </figure>

      <div className="cs-grid">
        <Block label={ui.context}><p>{cs.context}</p></Block>
        <Block label={ui.data}><List items={cs.data} /></Block>
      </div>

      <Block label={ui.approach}><List items={cs.approach} ordered /></Block>

      <div className="cs-grid">
        <Block label={ui.findings}><List items={cs.findings} /></Block>
        <Block label={ui.validation}><List items={cs.validation} /></Block>
      </div>

      <section className="cs-sowhat">
        <h2 className="cs-label">{ui.soWhat}</h2>
        <p>{cs.soWhat}</p>
      </section>

      {moreImages.length > 0 && (
        <div className="grid-2">
          {moreImages.map((src, i) => (
            <figure key={src} className="card cs-figure">
              <img src={src} alt={moreAlts[i]} loading="lazy" />
            </figure>
          ))}
        </div>
      )}

      <div className="cs-grid">
        <Block label={ui.limitations}><List items={cs.limitations} /></Block>
        <Block label={ui.next}><p>{cs.next}</p></Block>
      </div>

      <a href={cs.repo} className="pill pill--dark cs-repo">{ui.repo}</a>
    </main>
  );
}
