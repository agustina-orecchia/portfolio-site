import { profile } from '../content.js';
import { useLanguage } from '../i18n.jsx';

export default function Hero() {
  const { t } = useLanguage();
  const h = t.hero;
  return (
    <section className="hero" id="top">
      <div className="hero__text intro-anim">
        <div className="chips">
          <span className="chip chip--lime">{h.role}</span>
          <span className="chip">{h.location}</span>
        </div>
        <h1 className="hero__title">
          {h.headline} <span className="highlight">{h.highlight}</span>
        </h1>
        <p className="hero__intro">{h.intro}</p>
        <div className="actions">
          <a href="#work" className="pill pill--dark">{h.ctaWork}</a>
          <a href="#how" className="pill pill--outline">{h.ctaHow}</a>
        </div>
      </div>

      <figure className="hero__portrait intro-anim intro-anim--late">
        {profile.portrait ? (
          <img src={profile.portrait} alt={h.portraitAlt} className="portrait" />
        ) : (
          <div className="portrait-placeholder">Portrait</div>
        )}
      </figure>
    </section>
  );
}
