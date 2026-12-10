import { useEffect, useState } from 'react';
import { useLanguage } from './i18n.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import HowIWork from './components/HowIWork.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';
import CaseStudy from './components/CaseStudy.jsx';

const CASE_PREFIX = '#/projects/';

function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

export default function App() {
  const { lang } = useLanguage();
  const hash = useHash();
  const caseSlug = hash.startsWith(CASE_PREFIX) ? hash.slice(CASE_PREFIX.length) : null;

  // Case study pages open at the top; section links (#work, #how…) scroll to their section.
  useEffect(() => {
    if (caseSlug) {
      window.scrollTo(0, 0);
      return;
    }
    const id = hash.replace('#', '');
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [hash, caseSlug]);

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
  }, [lang, caseSlug]);

  return (
    <div className="page">
      <div className="container">
        <Header />
        {caseSlug ? (
          <CaseStudy slug={caseSlug} />
        ) : (
          <main>
            <Hero />
            <Work />
            <HowIWork />
            <Experience />
          </main>
        )}
        <Contact />
      </div>
    </div>
  );
}
