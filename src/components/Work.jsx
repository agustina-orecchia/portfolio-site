import { profile } from '../content.js';
import { useLanguage } from '../i18n.jsx';
import { caseStudies } from '../caseStudies.js';

function FeaturedCard({ project, caseLink, labels, delay = 0 }) {
  return (
    <article
      className={`card project ${project.wide ? 'project--wide' : ''}`}
      data-reveal
      style={{ '--delay': `${delay}ms` }}
    >
      <a href={caseLink} className="project__image" aria-label={project.title}>
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
      </a>
      <div className="project__body">
        <span className="eyebrow">{project.tag}</span>
        <h3>
          <a href={caseLink}>{project.title}</a>
        </h3>
        <p className="muted">{project.summary}</p>
        <p className="sowhat">
          <strong>{labels.soWhat}:</strong> {project.soWhat}
        </p>
        <p className="small">{project.stack}</p>
        <div className="project__links">
          <a href={caseLink} className="strong-link">{labels.readMore}</a>
          <a href={project.link} className="small">GitHub ↗</a>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const { lang, t } = useLanguage();
  const cs = caseStudies[lang];
  const caseLink = (id) => `#/projects/${cs.byId[id].slug}`;
  const [first, ...rest] = t.featured;
  return (
    <section id="work" className="section section--first">
      <div className="section__head" data-reveal>
        <h2>{t.work.title}</h2>
        <a href={profile.githubRepo} className="strong-link">{t.work.githubLink}</a>
      </div>

      <FeaturedCard project={first} caseLink={caseLink(first.id)} labels={cs.ui} />
      <div className="grid-2">
        {rest.map((p, i) => (
          <FeaturedCard key={p.id} project={p} caseLink={caseLink(p.id)} labels={cs.ui} delay={i * 120} />
        ))}
      </div>

      <div className="card list" data-reveal>
        <div className="list__head">{t.work.moreTitle}</div>
        {t.moreWork.map((p) => (
          <a key={p.id} href={p.link} className="list__row">
            <strong>{p.title}</strong>
            <span className="muted">{p.summary}</span>
            <span className={p.highlight ? 'chip chip--lime chip--sm' : 'small'}>{p.meta}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
