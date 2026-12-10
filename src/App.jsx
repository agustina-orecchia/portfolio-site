import { useEffect } from 'react';
import { useLanguage } from './i18n.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import HowIWork from './components/HowIWork.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const { lang } = useLanguage();

  // Fade sections in as they scroll into view.
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);

  return (
    <div className="page">
      <div className="container">
        <Header />
        <main>
          <Hero />
          <Work />
          <HowIWork />
          <Experience />
        </main>
        <Contact />
      </div>
    </div>
  );
}
