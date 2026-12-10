import { profile } from '../content.js';
import { useLanguage } from '../i18n.jsx';

export default function Contact() {
  const { t } = useLanguage();
  return (
    <footer id="contact" className="contact" data-reveal>
      <div>
        <span className="hand hand--lime">{t.contact.kicker}</span>
        <h2>{t.contact.title}</h2>
      </div>
      <div className="contact__links">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.linkedin}>{profile.linkedinLabel}</a>
        <a href={profile.github}>{profile.githubLabel}</a>
      </div>
    </footer>
  );
}
