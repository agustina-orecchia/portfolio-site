import { profile } from '../content.js';
import { useLanguage } from '../i18n.jsx';

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  return (
    <header className="header">
      <a href="#top" className="brand">{profile.name}</a>
      <nav className="nav" aria-label="Main">
        <a href="#work">{t.nav.work}</a>
        <a href="#how">{t.nav.how}</a>
        <a href="#experience">{t.nav.experience}</a>
        <div className="lang-switch" role="group" aria-label="Language / Idioma">
          {['en', 'es'].map((code) => (
            <button
              key={code}
              type="button"
              className={lang === code ? 'is-active' : ''}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
        {profile.cvFile ? (
          <a href={profile.cvFile} className="pill pill--outline" download>{t.nav.cv}</a>
        ) : (
          <a href="#contact" className="pill pill--outline">{t.nav.contact}</a>
        )}
      </nav>
    </header>
  );
}
