import { Target, Layers, Cpu, GraduationCap, Server } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="section-wrapper border-top border-eng">
      <div className="container">
        
        <div className="section-tag">
          <Target size={13} />
          Profile Dossier
        </div>

        <h2 className="section-heading">
          Engineering profile &amp; academic foundation
        </h2>

        <p className="section-description">
          An overview of my academic credentials, software engineering background, full-stack capabilities, and practical interest in scalable backend systems and artificial intelligence.
        </p>

        <div className="row g-4">
          
          {/* Card 1: Academic Education & Background */}
          <div className="col-lg-6">
            <div className="eng-card h-100 p-4 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <span className="font-mono text-muted" style={{ fontSize: '0.78rem' }}>// 01</span>
                    <h3 className="h5 fw-bold mb-0 text-white">Academic Foundation</h3>
                  </div>
                  <span className="badge rounded-pill font-mono" style={{ background: 'rgba(255, 255, 255, 0.08)', color: '#ffffff', border: '1px solid rgba(255, 255, 255, 0.16)', fontSize: '0.72rem' }}>
                    CGPA: 8.82
                  </span>
                </div>

                <div className="p-3 rounded mb-3" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)' }}>
                  <div className="d-flex align-items-start gap-3">
                    <div className="p-2 rounded bg-black border border-eng text-white mt-1">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <div className="text-white fw-bold" style={{ fontSize: '1.02rem' }}>
                        B.Tech in Information Technology
                      </div>
                      <div className="text-secondary" style={{ fontSize: '0.88rem' }}>
                        Sri Manakula Vinayagar Engineering College
                      </div>
                      <div className="font-mono text-muted mt-1" style={{ fontSize: '0.76rem' }}>
                        Puducherry, India · 2023 – 2027 · CGPA: 8.82
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-secondary leading-relaxed mb-3" style={{ fontSize: '0.92rem' }}>
                  Strong foundational coursework in Data Structures &amp; Algorithms, Object-Oriented Programming (Java), Database Management Systems, Software Engineering, and Operating Systems.
                </p>

                <div className="p-3 rounded" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)' }}>
                  <div className="font-mono text-muted mb-1" style={{ fontSize: '0.72rem' }}>SECONDARY EDUCATION</div>
                  <div className="text-white fw-semibold" style={{ fontSize: '0.88rem' }}>
                    Vivekanandha Higher Secondary School (Class XII)
                  </div>
                  <div className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
                    Percentage: 92.33% · Distinction in Mathematics &amp; Computer Science
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2 pt-3 mt-3 border-top border-eng">
                <span className="tech-pill">B.Tech IT</span>
                <span className="tech-pill">CGPA: 8.82</span>
                <span className="tech-pill">SMVEC</span>
                <span className="tech-pill">Class XII: 92.33%</span>
              </div>
            </div>
          </div>

          {/* Card 2: Technical Philosophy & Core Focus */}
          <div className="col-lg-6">
            <div className="eng-card h-100 p-4 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <span className="font-mono text-muted" style={{ fontSize: '0.78rem' }}>// 02</span>
                    <h3 className="h5 fw-bold mb-0 text-white">Technical Focus &amp; Interests</h3>
                  </div>
                  <span className="font-mono text-muted" style={{ fontSize: '0.72rem' }}>ENGINEERING ETHOS</span>
                </div>

                <p className="text-secondary leading-relaxed mb-4" style={{ fontSize: '0.94rem' }}>
                  My engineering journey focuses on the convergence of robust backend services, fluid modern frontend architectures, and practical artificial intelligence applications:
                </p>

                <div className="d-flex flex-column gap-3 mb-3">
                  <div className="d-flex align-items-start gap-3 p-3 rounded" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)' }}>
                    <Server size={18} className="mt-1 text-white flex-shrink-0" />
                    <div>
                      <div className="text-white fw-semibold" style={{ fontSize: '0.9rem' }}>Backend &amp; Distributed Systems</div>
                      <div className="text-secondary" style={{ fontSize: '0.82rem', lineHeight: 1.55 }}>
                        Architecting microservices using Spring Boot and FastAPI, implementing transactional integrity with PostgreSQL and MySQL, and building deterministic API pipelines.
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3 p-3 rounded" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)' }}>
                    <Layers size={18} className="mt-1 text-white flex-shrink-0" />
                    <div>
                      <div className="text-white fw-semibold" style={{ fontSize: '0.9rem' }}>Frontend Craft &amp; ReactJS</div>
                      <div className="text-secondary" style={{ fontSize: '0.82rem', lineHeight: 1.55 }}>
                        Crafting responsive web applications with ReactJS, semantic HTML, and modern CSS, emphasizing zero cumulative layout shift and tactile micro-interactions.
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3 p-3 rounded" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)' }}>
                    <Cpu size={18} className="mt-1 text-white flex-shrink-0" />
                    <div>
                      <div className="text-white fw-semibold" style={{ fontSize: '0.9rem' }}>Applied AI &amp; Machine Learning</div>
                      <div className="text-secondary" style={{ fontSize: '0.82rem', lineHeight: 1.55 }}>
                        Developing intelligent solutions like multi-agent verification copilots, supplier risk prediction models, and real-time streaming sentiment analysis pipelines.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2 pt-3 border-top border-eng">
                <span className="tech-pill">Software Engineering</span>
                <span className="tech-pill">Full-Stack Development</span>
                <span className="tech-pill">Applied AI</span>
                <span className="tech-pill">Microservices</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
