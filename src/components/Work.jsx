import { profile } from '../content.js';
import { useLanguage } from '../i18n.jsx';

function FeaturedCard({ project, onGithub, delay = 0 }) {
  return (
    <article
      className={`card project ${project.wide ? 'project--wide' : ''}`}
      data-reveal
      style={{ '--delay': `${delay}ms` }}
    >
      <a href={project.link} className="project__image" aria-label={`${project.title} ${onGithub}`}>
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
      </a>
      <div className="project__body">
        <span className="eyebrow">{project.tag}</span>
        <h3>
          <a href={project.link}>{project.title}</a>
        </h3>
        <p className="muted">{project.summary}</p>
        <p className="small">{project.stack}</p>
      </div>
    </article>
  );
}

export default function Work() {
  const { t } = useLanguage();
  const [first, ...rest] = t.featured;
  return (
    <section id="work" className="section section--first">
      <div className="section__head" data-reveal>
        <h2>{t.work.title}</h2>
        <a href={profile.githubRepo} className="strong-link">{t.work.githubLink}</a>
      </div>

      <FeaturedCard project={first} onGithub={t.work.onGithub} />
      <div className="grid-2">
        {rest.map((p, i) => (
          <FeaturedCard key={p.id} project={p} onGithub={t.work.onGithub} delay={i * 120} />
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
