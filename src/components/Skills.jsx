import { useState } from 'react';
import { RESUME_DATA } from '../data/resumeData';
import { Cpu, Terminal, CheckCircle2, Code2, Server, Database, Wrench, Layers } from 'lucide-react';

export const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState(
    RESUME_DATA.skills.categories[0].items[0]
  );
  const [activeCategoryId, setActiveCategoryId] = useState(
    RESUME_DATA.skills.categories[0].id
  );

  const getCategoryIcon = (id) => {
    switch (id) {
      case 'programming':
        return <Code2 size={16} />;
      case 'frontend':
        return <Layers size={16} />;
      case 'backend':
        return <Server size={16} />;
      case 'database':
        return <Database size={16} />;
      case 'tools':
        return <Wrench size={16} />;
      default:
        return <Cpu size={16} />;
    }
  };

  return (
    <section id="skills" className="section-wrapper border-top border-eng">
      <div className="container">
        
        <div className="section-tag">
          <Cpu size={13} />
          Technical Skills
        </div>

        <h2 className="section-heading">
          Categorized technical skills &amp; stack context
        </h2>

        <p className="section-description">
          Core technical competencies categorized across programming languages, modern frontend libraries, backend frameworks, relational databases, and industry-standard tools.
        </p>

        <div className="row g-4">
          
          {/* Left Column: Categorized Skill Modules */}
          <div className="col-lg-7">
            <div className="d-flex flex-column gap-3">
              {RESUME_DATA.skills.categories.map((category) => {
                const isActiveCat = activeCategoryId === category.id;
                return (
                  <div 
                    key={category.id} 
                    className="eng-card p-3 p-md-4"
                    style={{
                      borderColor: isActiveCat ? 'rgba(255, 255, 255, 0.28)' : 'var(--border-subtle)',
                      background: isActiveCat ? '#111114' : 'var(--bg-card)'
                    }}
                  >
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div className="d-flex align-items-center gap-2">
                        <span className="text-white d-flex align-items-center justify-content-center">
                          {getCategoryIcon(category.id)}
                        </span>
                        <span className="font-mono text-white fw-semibold" style={{ fontSize: '0.85rem', letterSpacing: '0.04em' }}>
                          // {category.name.toUpperCase()}
                        </span>
                      </div>
                      <span className="font-mono text-muted" style={{ fontSize: '0.72rem' }}>
                        {category.items.length} TECHNOLOGIES
                      </span>
                    </div>

                    <p className="text-secondary mb-3" style={{ fontSize: '0.82rem', lineHeight: 1.55 }}>
                      {category.description}
                    </p>

                    <div className="d-flex flex-wrap gap-2">
                      {category.items.map((item) => {
                        const isSelected = selectedSkill.name === item.name;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => {
                              setSelectedSkill(item);
                              setActiveCategoryId(category.id);
                            }}
                            className={`btn-engineering border-0 ${isSelected ? 'tech-pill-active' : 'tech-pill'}`}
                            style={{ 
                              cursor: 'pointer', 
                              outline: 'none',
                              fontSize: '0.8rem',
                              padding: '6px 14px'
                            }}
                          >
                            <span>{item.name}</span>
                            {isSelected && <span style={{ color: '#ffffff', fontSize: '0.65rem' }}>●</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Skill Inspector */}
          <div className="col-lg-5">
            <div className="position-sticky" style={{ top: '100px' }}>
              <div className="eng-card eng-card-highlight p-4">
                
                <div className="d-flex justify-content-between align-items-center pb-3 mb-3 border-bottom border-eng">
                  <div className="d-flex align-items-center gap-2 font-mono" style={{ fontSize: '0.8rem', color: '#ffffff' }}>
                    <Terminal size={15} style={{ color: '#ffffff' }} />
                    <span>SKILL_INSPECTOR.SYS</span>
                  </div>
                  <span className="badge font-mono rounded-pill" style={{ background: 'rgba(255, 255, 255, 0.08)', color: '#ffffff', border: '1px solid rgba(255, 255, 255, 0.15)', fontSize: '0.7rem' }}>
                    PRODUCTION CONTEXT
                  </span>
                </div>

                <div className="mb-3">
                  <span className="font-mono text-muted" style={{ fontSize: '0.72rem' }}>SELECTED TECHNOLOGY</span>
                  <h3 className="h4 fw-bold text-white mb-1 mt-1" style={{ letterSpacing: '-0.02em' }}>
                    {selectedSkill.name}
                  </h3>
                </div>

                <div className="p-3 rounded mb-4" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-subtle)' }}>
                  <div className="font-mono text-muted mb-2" style={{ fontSize: '0.72rem' }}>PRACTICAL ROLE &amp; IMPLEMENTATION</div>
                  <p className="text-secondary leading-relaxed mb-0" style={{ fontSize: '0.88rem', lineHeight: 1.65 }}>
                    {selectedSkill.role}
                  </p>
                </div>

                <div className="font-mono text-muted mb-2" style={{ fontSize: '0.72rem' }}>INTEGRATION IN SHOWCASE PROJECTS</div>
                <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                  <li className="d-flex align-items-start gap-2 text-secondary" style={{ fontSize: '0.84rem' }}>
                    <CheckCircle2 size={14} className="mt-1 flex-shrink-0 text-white" />
                    <span>Implemented in portfolio systems (SYNAPTIQ, SYNQRA, VERIFIN, Digital Twin, SentimentFlow)</span>
                  </li>
                  <li className="d-flex align-items-start gap-2 text-secondary" style={{ fontSize: '0.84rem' }}>
                    <CheckCircle2 size={14} className="mt-1 flex-shrink-0 text-white" />
                    <span>Demonstrated in 100+ LeetCode DSA solutions and national hackathons</span>
                  </li>
                  <li className="d-flex align-items-start gap-2 text-secondary" style={{ fontSize: '0.84rem' }}>
                    <CheckCircle2 size={14} className="mt-1 flex-shrink-0 text-white" />
                    <span>Adheres to clean architecture, SOLID principles, and type safety</span>
                  </li>
                </ul>

                <div className="p-2 rounded font-mono text-center" style={{ background: 'rgba(255, 255, 255, 0.04)', color: '#ffffff', fontSize: '0.74rem', border: '1px solid rgba(255, 255, 255, 0.12)' }}>
                  CLICK ANY BADGE TO INSPECT ARCHITECTURAL CONTEXT
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
