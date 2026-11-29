import { useState, Fragment } from 'react';
import { RESUME_DATA } from '../data/resumeData';
import { Code, ArrowRight, X, Globe } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  // Render a modern, tailored visual diagram / mockup header for each project
  const renderProjectVisualHeader = (project) => {
    switch (project.id) {
      case 'synaptiq':
        return (
          <div className="p-3 rounded mb-3" style={{ background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.7) 100%)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="font-mono text-muted" style={{ fontSize: '0.7rem' }}>INTERFACE // AI_CAMPUS_CHATBOT.JSX</span>
              <span className="badge font-mono" style={{ background: 'rgba(56, 189, 248, 0.1)', color: 'var(--accent-cyan)', border: '1px solid rgba(56, 189, 248, 0.25)', fontSize: '0.66rem' }}>FASTAPI + MYSQL</span>
            </div>
            <div className="p-2 rounded font-mono" style={{ background: 'rgba(0, 0, 0, 0.6)', border: '1px solid rgba(255, 255, 255, 0.06)', fontSize: '0.74rem' }}>
              <div className="text-secondary">&gt; query: "Course schedule &amp; administrative form deadlines"</div>
              <div className="text-white mt-1">&gt; response: [Contextual NLP Resolution · 200 OK · 38ms]</div>
            </div>
          </div>
        );
      case 'synqra':
        return (
          <div className="p-3 rounded mb-3" style={{ background: 'linear-gradient(135deg, rgba(20, 20, 25, 0.5) 0%, rgba(10, 10, 14, 0.8) 100%)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="font-mono text-muted" style={{ fontSize: '0.7rem' }}>PIPELINE // SPRING_BOOT_ORDERS.JAVA</span>
              <span className="badge font-mono" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-emerald)', border: '1px solid rgba(16, 185, 129, 0.25)', fontSize: '0.66rem' }}>ML RISK MODEL</span>
            </div>
            <div className="p-2 rounded font-mono" style={{ background: 'rgba(0, 0, 0, 0.6)', border: '1px solid rgba(255, 255, 255, 0.06)', fontSize: '0.74rem' }}>
              <div className="text-secondary">&gt; supplier_id: #SUP-904 | reliability_score: 94.2%</div>
              <div className="text-white mt-1">&gt; order_lifecycle: [ORDERED → IN_TRANSIT → DELIVERED]</div>
            </div>
          </div>
        );
      case 'verifin':
        return (
          <div className="p-3 rounded mb-3" style={{ background: 'linear-gradient(135deg, rgba(30, 27, 75, 0.4) 0%, rgba(15, 15, 25, 0.8) 100%)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="font-mono text-muted" style={{ fontSize: '0.7rem' }}>ORCHESTRATOR // NETWORKX_DAG_WAVE.PY</span>
              <span className="badge font-mono" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8', border: '1px solid rgba(99, 102, 241, 0.3)', fontSize: '0.66rem' }}>ZERO DISBURSAL GUARANTEE</span>
            </div>
            <div className="p-2 rounded font-mono" style={{ background: 'rgba(0, 0, 0, 0.6)', border: '1px solid rgba(255, 255, 255, 0.06)', fontSize: '0.74rem' }}>
              <div className="text-secondary">&gt; trust_gate: GST vs Bank Statement Triangulation [Grade B]</div>
              <div className="text-white mt-1">&gt; circular_flow: Directed cycle check passed · 54 Pytests OK</div>
            </div>
          </div>
        );
      case 'digital-twin':
        return (
          <div className="p-3 rounded mb-3" style={{ background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.5) 0%, rgba(9, 11, 16, 0.8) 100%)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="font-mono text-muted" style={{ fontSize: '0.7rem' }}>3D_SPATIAL // WAREHOUSE_TWIN.CANVAS</span>
              <span className="badge font-mono" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.25)', fontSize: '0.66rem' }}>WEBSOCKET TELEMETRY</span>
            </div>
            <div className="p-2 rounded font-mono" style={{ background: 'rgba(0, 0, 0, 0.6)', border: '1px solid rgba(255, 255, 255, 0.06)', fontSize: '0.74rem' }}>
              <div className="text-secondary">&gt; bay_nodes: 48 bays monitored · Real-time occupancy 86.4%</div>
              <div className="text-white mt-1">&gt; telemetry_socket: [EVENT: STOCK_ALLOCATION_OPTIMIZED]</div>
            </div>
          </div>
        );
      case 'sentimentflow':
        return (
          <div className="p-3 rounded mb-3" style={{ background: 'linear-gradient(135deg, rgba(19, 35, 30, 0.5) 0%, rgba(8, 14, 12, 0.8) 100%)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="font-mono text-muted" style={{ fontSize: '0.7rem' }}>STREAM // SSE_BROADCASTER.PY</span>
              <span className="badge font-mono" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-emerald)', border: '1px solid rgba(16, 185, 129, 0.25)', fontSize: '0.66rem' }}>&lt;45MS INFERENCE</span>
            </div>
            <div className="p-2 rounded font-mono" style={{ background: 'rgba(0, 0, 0, 0.6)', border: '1px solid rgba(255, 255, 255, 0.06)', fontSize: '0.74rem' }}>
              <div className="text-secondary">&gt; feedback_stream: "Outstanding performance on checkout flow"</div>
              <div className="text-white mt-1">&gt; sentiment: POSITIVE (0.97 confidence) · SSE Broadcasted</div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="section-wrapper border-top border-eng">
      <div className="container">
        
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2">
          <div className="section-tag mb-0">
            <Code size={13} />
            Showcase Projects
          </div>
          <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
            5 VERIFIED ENGINEERING SYSTEMS
          </span>
        </div>

        <h2 className="section-heading">
          Featured engineering projects &amp; architecture teardowns
        </h2>

        <p className="section-description">
          A showcase of full-stack platforms, microservices, multi-agent systems, and real-time streaming architectures. Each project features clear problem formulations, deterministic code invariants, and verified technology stacks.
        </p>

        {/* Project Cards Grid */}
        <div className="row g-4">
          {RESUME_DATA.projects.map((project, idx) => (
            <div key={project.id} className="col-lg-6">
              <div 
                className="eng-card h-100 p-4 d-flex flex-column justify-content-between cursor-pointer"
                onClick={() => setSelectedProject(project)}
                style={{ cursor: 'pointer' }}
              >
                <div>
                  
                  {/* Header & Meta */}
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <div className="d-flex align-items-center gap-2">
                        <span className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
                          0{idx + 1} // SYSTEM
                        </span>
                        <span className="badge rounded-pill font-mono" style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#ffffff', border: '1px solid rgba(255, 255, 255, 0.12)', fontSize: '0.68rem' }}>
                          {project.category}
                        </span>
                      </div>
                      
                      <h3 className="h4 fw-bold text-white mb-1 mt-2" style={{ letterSpacing: '-0.025em' }}>
                        {project.title}
                      </h3>
                      <div className="font-mono text-secondary" style={{ fontSize: '0.8rem' }}>
                        {project.subtitle}
                      </div>
                    </div>

                    <span className="badge rounded-pill font-mono" style={{ background: 'rgba(16, 185, 129, 0.08)', color: 'var(--accent-emerald)', border: '1px solid rgba(16, 185, 129, 0.25)', fontSize: '0.68rem' }}>
                      {project.status}
                    </span>
                  </div>

                  {/* Visual Representation Header */}
                  {renderProjectVisualHeader(project)}

                  {/* Summary / Tagline */}
                  <p className="text-secondary leading-relaxed mb-3" style={{ fontSize: '0.9rem', lineHeight: 1.65 }}>
                    {project.tagline}
                  </p>

                  {/* Problem & Solution Snippet */}
                  <div className="p-3 rounded mb-3" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)' }}>
                    <div className="font-mono text-muted mb-1" style={{ fontSize: '0.72rem' }}>PROBLEM STATEMENT:</div>
                    <p className="text-secondary mb-0" style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
                      {project.problem}
                    </p>
                  </div>

                  {/* Architecture Flow Micro-Visualizer */}
                  <div className="pipeline-flow mb-3">
                    {project.flow.map((node, i) => (
                      <Fragment key={node}>
                        <span className="pipeline-node">{node}</span>
                        {i < project.flow.length - 1 && (
                          <span className="pipeline-arrow">→</span>
                        )}
                      </Fragment>
                    ))}
                  </div>

                </div>

                {/* Footer with Tech Stack & Actions */}
                <div>
                  <div className="d-flex flex-wrap gap-2 mb-3 pt-3 border-top border-eng">
                    {project.technologies.map((t) => (
                      <span key={t} className="tech-pill">{t}</span>
                    ))}
                  </div>

                  <div className="d-flex justify-content-between align-items-center pt-2">
                    <button 
                      type="button"
                      className="btn-engineering btn-secondary-eng px-3 py-2 text-white"
                      style={{ fontSize: '0.82rem' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                    >
                      <span>Inspect Technical Architecture</span>
                      <ArrowRight size={14} />
                    </button>

                    <div className="d-flex align-items-center gap-2">
                      {project.liveDemo && (
                        <a 
                          href={project.liveDemo} 
                          target="_blank" 
                          rel="noreferrer"
                          className="btn-engineering btn-ghost-eng p-2"
                          onClick={(e) => e.stopPropagation()}
                          title="Live Demo"
                        >
                          <Globe size={18} />
                        </a>
                      )}
                      {project.github && (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noreferrer"
                          className="btn-engineering btn-ghost-eng p-2"
                          onClick={(e) => e.stopPropagation()}
                          title="View Repository"
                        >
                          <FaGithub size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Detailed Technical Case Study Modal */}
        {selectedProject && (
          <div className="case-study-modal-backdrop" onClick={() => setSelectedProject(null)}>
            <div 
              className="case-study-modal-content p-4 p-md-5" 
              role="dialog" 
              aria-modal="true" 
              aria-labelledby="modal-project-title"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Modal Header */}
              <div className="d-flex justify-content-between align-items-start pb-3 mb-4 border-bottom border-eng">
                <div>
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span className="font-mono text-muted" style={{ fontSize: '0.75rem' }}>SYSTEM SPECIFICATION</span>
                    <span style={{ color: 'var(--border-strong)' }}>|</span>
                    <span className="font-mono text-white fw-bold" style={{ fontSize: '0.75rem' }}>{selectedProject.id.toUpperCase()}</span>
                  </div>
                  <h3 id="modal-project-title" className="h3 fw-bold text-white mb-1" style={{ letterSpacing: '-0.03em' }}>
                    {selectedProject.title} — {selectedProject.subtitle}
                  </h3>
                </div>

                <button 
                  type="button" 
                  className="btn-engineering btn-ghost-eng p-2 text-white" 
                  onClick={() => setSelectedProject(null)}
                  title="Close Case Study"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Technical Breakdown Grid */}
              <div className="row g-4 mb-4">
                
                <div className="col-md-6">
                  <div className="p-3 rounded h-100" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)' }}>
                    <div className="font-mono text-muted mb-2" style={{ fontSize: '0.74rem', letterSpacing: '0.05em' }}>
                      PROBLEM DEFINITION
                    </div>
                    <p className="text-secondary leading-relaxed mb-0" style={{ fontSize: '0.88rem' }}>
                      {selectedProject.problem}
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="p-3 rounded h-100" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.14)' }}>
                    <div className="font-mono text-white mb-2" style={{ fontSize: '0.74rem', letterSpacing: '0.05em' }}>
                      ENGINEERED SOLUTION
                    </div>
                    <p className="text-secondary leading-relaxed mb-0" style={{ fontSize: '0.88rem' }}>
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

              </div>

              {/* System Architecture Flow */}
              <div className="mb-4">
                <div className="font-mono text-muted mb-2" style={{ fontSize: '0.75rem' }}>
                  END-TO-END ARCHITECTURE PIPELINE
                </div>
                <div className="p-3 rounded" style={{ background: '#050507', border: '1px solid var(--border-subtle)' }}>
                  <div className="row g-3">
                    {selectedProject.architecture.map((arch, aIdx) => (
                      <div key={aIdx} className="col-sm-6 col-lg-3">
                        <div className="p-3 rounded h-100" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-subtle)' }}>
                          <div className="font-mono text-muted" style={{ fontSize: '0.7rem' }}>
                            LAYER 0{aIdx + 1}
                          </div>
                          <div className="fw-semibold text-white mt-1" style={{ fontSize: '0.84rem' }}>
                            {arch.layer}
                          </div>
                          <div className="font-mono text-secondary mt-1" style={{ fontSize: '0.74rem', lineHeight: 1.5 }}>
                            {arch.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* My Contributions & Key Features */}
              <div className="row g-4 mb-4">
                <div className="col-md-7">
                  <div className="font-mono text-muted mb-2" style={{ fontSize: '0.75rem' }}>
                    KEY FUNCTIONAL CAPABILITIES
                  </div>
                  <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                    {selectedProject.keyFeatures.map((feat, kIdx) => (
                      <li key={kIdx} className="d-flex align-items-start gap-2 text-secondary" style={{ fontSize: '0.86rem' }}>
                        <span className="text-white">▹</span>
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-md-5">
                  <div className="font-mono text-muted mb-2" style={{ fontSize: '0.75rem' }}>
                    MY DIRECT CONTRIBUTION
                  </div>
                  <div className="p-3 rounded" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)' }}>
                    <p className="text-secondary mb-0 leading-relaxed" style={{ fontSize: '0.86rem' }}>
                      {selectedProject.myContribution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Footer with Repository Link */}
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pt-3 border-top border-eng">
                <div className="d-flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech} className="tech-pill">{tech}</span>
                  ))}
                </div>

                <div className="d-flex gap-2">
                  {selectedProject.github && (
                    <a 
                      href={selectedProject.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="btn-engineering btn-primary-eng"
                    >
                      <FaGithub size={16} />
                      <span>View GitHub Repository</span>
                    </a>
                  )}
                  <button 
                    type="button" 
                    className="btn-engineering btn-secondary-eng"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
