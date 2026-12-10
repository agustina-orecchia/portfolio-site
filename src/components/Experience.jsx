import { useLanguage } from '../i18n.jsx';

export default function Experience() {
  const { t } = useLanguage();
  return (
    <section id="experience" className="section experience" data-reveal>
      <h2>{t.experienceTitle}</h2>
      <ul className="timeline">
        {t.experience.map((e) => (
          <li key={e.id}>
            <span className="muted">{e.years}</span>
            <strong>
              {e.role} · {e.org}
            </strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
