import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((item) => revealObserver.observe(item));

    const nav = document.getElementById('primary-nav');
    const sectionLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
    const sections = document.querySelectorAll('main section[id]');
    let sectionObserver;

    if (sectionLinks.length > 0) {
      sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            sectionLinks.forEach((link) => {
              link.classList.toggle(
                'is-active',
                link.getAttribute('href') === '#' + entry.target.id
              );
            });
          });
        },
        { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
      );
      sections.forEach((section) => sectionObserver.observe(section));
    }

    return () => {
      revealObserver.disconnect();
      if (sectionObserver) sectionObserver.disconnect();
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#home">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
