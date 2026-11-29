import { useState } from 'react';
import { RESUME_DATA } from '../data/resumeData';
import { ArrowUpRight, FileDown, Copy, Check, Sparkles, Code2, Layers, Server, Brain } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export const Hero = () => {
  const [copied, setCopied] = useState(false);
  const [activeTrack, setActiveTrack] = useState(0);

  const learningTracks = [
    {
      id: "frontend",
      title: "Frontend Engineering",
      subtitle: "React 19, TypeScript & High-Performance UI",
      status: "DEEPENING",
      icon: Layers,
      description: "Advanced React concurrent features, modular component architecture, responsive design systems, and state management.",
      topics: ["React 19 & Hooks", "TypeScript Type Systems", "Responsive CSS & Bootstrap", "State Optimization"]
    },
    {
      id: "springboot",
      title: "Spring Boot & Java Backend",
      subtitle: "Enterprise Microservices & REST Architectures",
      status: "IN PROGRESS",
      icon: Server,
      description: "Building production-grade backend services with Spring Boot 3.x, Spring Security, REST APIs, and relational persistence.",
      topics: ["Spring Boot 3.x REST APIs", "Spring Security & JWT", "Hibernate & JPA", "PostgreSQL ACID"]
    },
    {
      id: "machinelearning",
      title: "Machine Learning & AI",
      subtitle: "Statistical Models & Predictive Telemetry",
      status: "ACTIVE STUDY",
      icon: Brain,
      description: "Studying statistical ML models, real-time Z-Score anomaly detection, time-series forecasting, and telemetry pipelines.",
      topics: ["Z-Score Statistical ML", "Anomaly Detection", "Scikit-Learn & Python", "Telemetry Modeling"]
    }
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RESUME_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const coreStack = [
    "Java", 
    "Python", 
    "ReactJS", 
    "Spring Boot", 
    "FastAPI", 
    "Node.js", 
    "MySQL", 
    "PostgreSQL", 
    "GitHub", 
    "Postman"
  ];

  return (
    <section id="hero" className="position-relative pt-5 pb-5 mt-4 mt-lg-5">
      <div className="container">
        
        {/* Top Status & Live Availability Beacon */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pt-4">
          <div 
            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill" 
            style={{ 
              background: 'rgba(255, 255, 255, 0.035)', 
              border: '1px solid var(--border-subtle)', 
              fontSize: '0.8rem',
              backdropFilter: 'blur(8px)'
            }}
          >
            <span className="status-indicator"></span>
            <span className="font-mono text-secondary">{RESUME_DATA.personal.location}</span>
            <span style={{ color: 'var(--border-strong)' }}>|</span>
            <span style={{ color: '#ffffff' }} className="font-mono fw-medium">Open to Software Engineering Roles</span>
          </div>

          <div className="d-none d-md-flex align-items-center gap-3 font-mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            <span className="d-flex align-items-center gap-1">
              <Sparkles size={13} style={{ color: '#ffffff' }} />
              1ST PRIZE NATIONAL HACKATHON
            </span>
            <span>//</span>
            <span>LEETCODE: 100+ SOLVED</span>
            <span>//</span>
            <span className="text-white">CGPA: 8.82</span>
          </div>
        </div>

        {/* Hero Main Content Row */}
        <div className="row align-items-center gy-5">
          
          {/* Left Column: Typography, Narrative, & Direct Actions */}
          <div className="col-lg-7">
            
            {/* Monogram / Avatar Identity Badge */}
            <div className="d-flex align-items-center gap-3 mb-4">
              <div className="position-relative">
                <img 
                  src="./profile.jpg" 
                  alt="Gunal S." 
                  className="rounded-circle object-fit-cover shadow-sm"
                  style={{
                    width: '68px',
                    height: '68px',
                    border: '1.5px solid rgba(255, 255, 255, 0.28)',
                    boxShadow: '0 4px 24px rgba(0, 0, 0, 0.9)'
                  }}
                  onError={(e) => {
                    e.currentTarget.src = '/profile.jpg';
                  }}
                />
                <span 
                  className="position-absolute bottom-0 end-0 bg-success border border-dark rounded-circle"
                  style={{ width: '13px', height: '13px' }}
                  title="Available for roles"
                ></span>
              </div>

              <div>
                <div className="font-mono text-uppercase fw-semibold" style={{ color: '#ffffff', fontSize: '0.88rem', letterSpacing: '0.08em' }}>
                  &gt; {RESUME_DATA.personal.name}
                </div>
                <div className="font-mono text-muted" style={{ fontSize: '0.8rem' }}>
                  {RESUME_DATA.personal.role}
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="display-4 fw-bold mb-4 text-white" style={{ letterSpacing: '-0.04em', lineHeight: 1.12 }}>
              Engineering resilient backend architectures and responsive, high-performance web applications.
            </h1>

            {/* Narrative Overview */}
            <p className="lead mb-4 text-secondary" style={{ fontSize: '1.05rem', maxWidth: '640px', lineHeight: 1.72 }}>
              Hi, I'm <strong className="text-white">Gunal S.</strong>, a Full-Stack Developer &amp; Software Engineer based in India. 
              I design production-ready microservices with Spring Boot, FastAPI, and Node.js, craft fluid user interfaces with React, 
              and explore intelligent AI data pipelines.
            </p>

            {/* CTAs & Social Links */}
            <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
              <a href="#projects" className="btn-engineering btn-primary-eng">
                <span>Explore Selected Projects</span>
                <ArrowUpRight size={16} />
              </a>
              
              <button 
                type="button" 
                onClick={handleCopyEmail}
                className="btn-engineering btn-secondary-eng"
              >
                {copied ? <Check size={16} style={{ color: 'var(--accent-emerald)' }} /> : <Copy size={16} />}
                <span>{copied ? "Email Copied!" : "Copy Email"}</span>
              </button>

              <a 
                href="#resume"
                className="btn-engineering btn-secondary-eng"
              >
                <FileDown size={16} />
                <span>Resume</span>
              </a>

              <div className="d-flex align-items-center gap-1 ms-sm-2">
                <a 
                  href={RESUME_DATA.personal.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="btn-engineering btn-ghost-eng p-2"
                  title="GitHub Profile"
                  aria-label="GitHub Profile"
                >
                  <FaGithub size={18} />
                </a>
                <a 
                  href={RESUME_DATA.personal.linkedin} 
                  target="_blank" 
                  rel="noreferrer"
                  className="btn-engineering btn-ghost-eng p-2"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedin size={18} />
                </a>
              </div>
            </div>

            {/* Core Stack Pills */}
            <div className="pt-2">
              <div className="d-flex align-items-center gap-2 mb-2">
                <Code2 size={13} className="text-muted" />
                <span className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>CORE TECHNOLOGIES:</span>
              </div>
              <div className="d-flex flex-wrap align-items-center gap-2">
                {coreStack.map((tech) => (
                  <span key={tech} className="tech-pill">{tech}</span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Active Learning Tracks & Benchmark Highlights */}
          <div className="col-lg-5">
            <div className="eng-card eng-card-highlight p-3 p-md-4">
              
              <div className="d-flex justify-content-between align-items-center pb-2 mb-3 border-bottom border-eng">
                <div className="d-flex align-items-center gap-2 font-mono" style={{ fontSize: '0.78rem', color: '#ffffff' }}>
                  <Sparkles size={14} style={{ color: '#ffffff' }} />
                  <span>ACTIVE_LEARNING // 2026_FOCUS</span>
                </div>
                <span className="badge rounded-pill font-mono" style={{ background: 'rgba(255, 255, 255, 0.08)', color: '#ffffff', border: '1px solid rgba(255, 255, 255, 0.16)', fontSize: '0.68rem' }}>
                  CONTINUOUS STUDY
                </span>
              </div>

              <p className="text-secondary mb-3" style={{ fontSize: '0.82rem', lineHeight: 1.6 }}>
                Actively strengthening core competencies across modern frontend engineering, enterprise Spring Boot architectures, and practical machine learning applications.
              </p>

              <div className="d-flex flex-column gap-2 mb-3">
                {learningTracks.map((track, idx) => {
                  const isCurrent = activeTrack === idx;
                  const IconComp = track.icon;
                  return (
                    <div 
                      key={track.id}
                      onClick={() => setActiveTrack(idx)}
                      className="p-3 rounded transition-fast cursor-pointer"
                      style={{
                        background: isCurrent ? 'rgba(255, 255, 255, 0.07)' : 'rgba(255, 255, 255, 0.02)',
                        border: isCurrent ? '1px solid rgba(255, 255, 255, 0.32)' : '1px solid var(--border-subtle)',
                        cursor: 'pointer'
                      }}
                    >
                      <div className="d-flex align-items-center justify-content-between mb-1">
                        <div className="d-flex align-items-center gap-2">
                          <div 
                            className="p-1 rounded d-flex align-items-center justify-content-center"
                            style={{ 
                              background: isCurrent ? 'rgba(255, 255, 255, 0.16)' : 'rgba(255, 255, 255, 0.05)',
                              color: '#ffffff' 
                            }}
                          >
                            <IconComp size={14} />
                          </div>
                          <div>
                            <span className="fw-semibold text-white d-block" style={{ fontSize: '0.86rem' }}>
                              {track.title}
                            </span>
                          </div>
                        </div>
                        <span className="badge rounded-pill font-mono" style={{ 
                          background: isCurrent ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.04)', 
                          color: isCurrent ? '#ffffff' : 'var(--text-muted)',
                          border: isCurrent ? '1px solid rgba(255, 255, 255, 0.28)' : '1px solid var(--border-subtle)',
                          fontSize: '0.66rem' 
                        }}>
                          {track.status}
                        </span>
                      </div>

                      <p className="text-secondary mb-2" style={{ fontSize: '0.78rem', lineHeight: 1.5 }}>
                        {track.description}
                      </p>

                      <div className="d-flex flex-wrap gap-1">
                        {track.topics.map((tp) => (
                          <span 
                            key={tp} 
                            className="badge font-mono" 
                            style={{ 
                              background: 'rgba(255, 255, 255, 0.035)', 
                              color: isCurrent ? '#ffffff' : 'var(--text-secondary)',
                              border: '1px solid rgba(255, 255, 255, 0.1)',
                              fontSize: '0.66rem',
                              fontWeight: 400
                            }}
                          >
                            {tp}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Benchmarks Grid */}
              <div className="row g-2 pt-2 border-top border-eng font-mono">
                <div className="col-4">
                  <div className="p-2 rounded text-center" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)' }}>
                    <div className="text-white fw-bold" style={{ fontSize: '1rem' }}>8.82</div>
                    <div className="text-muted" style={{ fontSize: '0.68rem' }}>B.Tech CGPA</div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="p-2 rounded text-center" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)' }}>
                    <div className="text-white fw-bold" style={{ fontSize: '1rem' }}>100+</div>
                    <div className="text-muted" style={{ fontSize: '0.68rem' }}>LeetCode DSA</div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="p-2 rounded text-center" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)' }}>
                    <div className="text-white fw-bold" style={{ fontSize: '1rem' }}>1st</div>
                    <div className="text-muted" style={{ fontSize: '0.68rem' }}>Nat. Hackathon</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll to Explore Landing Indicator */}
        <div className="d-flex justify-content-center align-items-center pt-5 mt-2">
          <a 
            href="#about" 
            className="d-flex flex-column align-items-center gap-2 text-decoration-none text-muted scroll-indicator-link"
            style={{ fontSize: '0.72rem', letterSpacing: '0.1em' }}
            aria-label="Scroll to explore portfolio sections"
          >
            <span className="font-mono">SCROLL TO EXPLORE</span>
            <div className="scroll-indicator-mouse" aria-hidden="true">
              <div className="scroll-indicator-wheel"></div>
            </div>
          </a>
        </div>

      </div>
    </section>
  );
};
