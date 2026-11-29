import { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { IntroPreloader } from './components/IntroPreloader';
import { RESUME_DATA } from './data/resumeData';
import { Terminal, FileDown, Menu, X } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 220;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="bg-engineering-grid position-relative min-vh-100">
      
      {/* Cinematic Splash Intro Preloader */}
      {!introFinished && (
        <IntroPreloader onComplete={() => setIntroFinished(true)} />
      )}

      {/* Top Ambient Highlight Glow */}
      <div className="bg-ambient-glow" aria-hidden="true"></div>

      {/* Modern Engineering Floating Navigation */}
      <nav className={`engineering-nav ${introFinished ? 'nav-visible' : 'nav-hidden'}`} aria-label="Main Navigation">
        <a 
          href="#hero" 
          className="d-flex align-items-center gap-2 text-decoration-none text-nowrap"
          style={{ color: '#ffffff', fontWeight: 600, fontSize: '0.86rem', whiteSpace: 'nowrap' }}
          onClick={handleNavClick}
        >
          <span className="p-1 rounded d-flex align-items-center justify-content-center" style={{ background: 'rgba(255, 255, 255, 0.08)', color: '#ffffff' }}>
            <Terminal size={14} />
          </span>
          <span className="font-mono">{RESUME_DATA.personal.name}</span>
        </a>

        {/* Desktop Nav Links */}
        <div className="d-flex align-items-center gap-1 nav-desktop-links">
          {navItems.map((item) => (
            <a 
              key={item.id}
              href={`#${item.id}`} 
              className={`nav-link-eng ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Resume Quick Button */}
        <div className="d-none d-md-flex align-items-center gap-2 ms-2">
          <a 
            href="#resume" 
            className="btn-engineering btn-secondary-eng py-1 px-3 d-flex align-items-center gap-1"
            style={{ fontSize: '0.78rem', minHeight: '34px' }}
          >
            <FileDown size={13} />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button 
          type="button"
          className="mobile-nav-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Nav Overlay Menu */}
      {mobileMenuOpen && (
        <div className="mobile-nav-overlay" role="dialog" aria-modal="true">
          {navItems.map((item) => (
            <a 
              key={item.id}
              href={`#${item.id}`} 
              className={activeSection === item.id ? 'active' : ''}
              onClick={handleNavClick}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#resume"
            className="btn-engineering btn-primary-eng text-center mt-2"
            onClick={handleNavClick}
            style={{ fontSize: '0.85rem' }}
          >
            <FileDown size={14} />
            <span>View Resume Dossier</span>
          </a>
        </div>
      )}

      {/* Main Content Sections */}
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>

    </div>
  );
}
