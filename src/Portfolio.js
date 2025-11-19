import React, { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, Github, ExternalLink, Award, TrendingUp, Users, Code, BarChart3, Brain, MapPin, Calendar, Briefcase, GraduationCap } from 'lucide-react';

const ExecutivePortfolio = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll('section[id]').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    
    const payload = { ...formData, access_key: 'b0a9b682-f14d-46fd-a7b1-6ced4931403e' };
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (json.success) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setFormStatus(''), 3000);
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  const achievements = [
    { icon: <Award size={24} />, metric: 'Amazon ML', label: 'Summer 2025 Intern', color: '#FF9900' },
    { icon: <TrendingUp size={24} />, metric: 'Production', label: 'Backend Systems', color: '#10B981' },
    { icon: <Brain size={24} />, metric: 'IIT Madras', label: 'Product Training', color: '#3B82F6' },
    { icon: <BarChart3 size={24} />, metric: 'Enterprise', label: 'Analytics @ Adani', color: '#8B5CF6' }
  ];

  const experiences = [
    {
      role: 'Product Management Trainee',
      company: 'IIT Madras',
      period: 'Nov 2025 - Present',
      location: 'Remote',
      highlights: [
        'Intensive product strategy and analytics training from premier institution',
        'Cross-functional exercises in UX design, market research, and product development',
        'Working on real-world case studies with industry mentors and product leaders'
      ],
      tags: ['Product Strategy', 'Analytics', 'UX Design', 'Market Research']
    },
    {
      role: 'Amazon ML Summer Intern',
      company: 'Amazon',
      period: 'August 2025',
      location: 'Remote',
      highlights: [
        'Selected for competitive ML internship program focused on applied machine learning at scale',
        'Working on scalable ML systems and model optimization for production environments',
        'Collaborating with senior engineers on cutting-edge AI infrastructure and deployment'
      ],
      tags: ['Machine Learning', 'Python', 'Scalability', 'Model Optimization']
    },
    
    {
      role: 'Backend Development Intern',
      company: 'Kidjig',
      period: 'May 2025 - July 2025',
      location: 'Remote',
      highlights: [
        'Architected production backend integrating Whisper & ElevenLabs APIs for voice intelligence',
        'Fine-tuned LLMs for improved voice classification, deployed to live product environment',
        'Built scalable MERN stack APIs with FFmpeg for multimedia processing at scale',
        'Developed comprehensive API documentation and maintained 99.9% uptime'
      ],
      tags: ['Node.js', 'MongoDB', 'LLMs', 'APIs', 'FastAPI']
    },
    {
      role: 'Power BI Analytics Intern',
      company: 'Adani Power Plant',
      period: 'Dec 2024 - Jan 2025',
      location: 'On-site',
      highlights: [
        'Developed enterprise dashboards visualizing plant operations for 500+ stakeholders',
        'Implemented advanced DAX calculations for real-time operational metrics and insights',
        'Improved decision-making efficiency by 20% through data-driven visualizations'
      ],
      tags: ['Power BI', 'DAX', 'Data Visualization', 'SQL']
    }
  ];

  const projects = [
    {
      title: 'Voice Intelligence Platform',
      subtitle: 'Production ML System @ Kidjig',
      description: 'Engineered end-to-end backend system integrating OpenAI Whisper and ElevenLabs APIs. Fine-tuned LLMs for enhanced voice classification accuracy, deployed to production serving active users with real-time processing capabilities.',
      impact: 'Production Live',
      tech: ['Python', 'FastAPI', 'MongoDB', 'LLMs', 'Docker', 'Whisper AI']
    },
    {
      title: 'Enterprise Analytics Dashboard',
      subtitle: 'Power Plant Operations @ Adani',
      description: 'Built comprehensive Power BI dashboards for plant operations monitoring. Implemented advanced DAX calculations for KPIs across generation, maintenance, and efficiency metrics, serving 500+ daily users.',
      impact: 'Active Users',
      tech: ['Power BI', 'DAX', 'SQL', 'Data Modeling', 'ETL']
    },
    {
      title: 'Hospital Management System',
      subtitle: 'Full-Stack Healthcare Platform',
      description: 'Developed secure CRUD application with role-based access control, patient records management, and appointment scheduling. RESTful API architecture with JWT authentication and comprehensive audit logging.',
      impact: 'Full-Stack Demo',
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT']
    },
    {
      title: 'Network Security ML Model',
      subtitle: 'DDoS Attack Detection System',
      description: 'Trained ML model for real-time DDoS detection using packet-level features. Achieved 96% accuracy on benchmark datasets through advanced feature engineering and ensemble methods with low latency.',
      impact: '96% Accuracy',
      tech: ['Python', 'Scikit-learn', 'Pandas', 'ML', 'Feature Engineering']
    }
  ];

  const skills = {
    'Backend & APIs': ['Python', 'Node.js', 'FastAPI', 'Express.js', 'MongoDB', 'PostgreSQL', 'RESTful APIs', 'Microservices'],
    'Machine Learning': ['TensorFlow', 'PyTorch', 'Scikit-learn', 'LLMs', 'Fine-tuning', 'Model Deployment', 'OpenAI APIs'],
    'Product & Analytics': ['Power BI', 'SQL', 'DAX', 'Product Strategy', 'Data Visualization', 'A/B Testing', 'User Research'],
    'Tools & Cloud': ['Docker', 'Git/GitHub', 'AWS', 'Linux', 'Postman', 'Jupyter', 'CI/CD', 'Supabase']
  };

  return (
    <div style={{ 
      fontFamily: 'Inter, sans-serif',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh'
    }}>
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(255,255,255,0.98)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        zIndex: 1000,
        padding: '1rem 0',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#1a1a1a', letterSpacing: '-0.02em' }}>
            Kartavya Srivastava
          </div>
          <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  textDecoration: 'none',
                  color: activeSection === item.toLowerCase() ? '#667eea' : '#4a5568',
                  fontWeight: activeSection === item.toLowerCase() ? 700 : 500,
                  fontSize: '0.95rem',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  padding: '0.5rem 0'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#667eea'}
                onMouseLeave={(e) => {
                  if (activeSection !== item.toLowerCase()) {
                    e.currentTarget.style.color = '#4a5568';
                  }
                }}
              >
                {item}
                {activeSection === item.toLowerCase() && (
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: 'linear-gradient(90deg, #667eea, #764ba2)',
                    borderRadius: '3px'
                  }} />
                )}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" style={{
        padding: '9rem 2rem 5rem',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.4
        }} />
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '850px' }}>
            <div style={{ 
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              background: 'rgba(255,255,255,0.25)',
              padding: '0.625rem 1.25rem',
              borderRadius: '50px',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '2rem',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              <Code size={18} />
              Backend Engineer • Machine Learning • Product Strategy
            </div>
            
            <h1 style={{
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 800,
              marginBottom: '1.75rem',
              lineHeight: 1.15,
              fontFamily: 'Playfair Display, serif',
              letterSpacing: '-0.02em'
            }}>
              Building Scalable Systems<br />That Drive Real Impact
            </h1>
            
            <p style={{
              fontSize: '1.3rem',
              lineHeight: 1.75,
              opacity: 0.97,
              marginBottom: '2.5rem',
              maxWidth: '750px',
              fontWeight: 400
            }}>
              Backend engineer and applied ML specialist with production experience at <strong>Amazon</strong> and <strong>Kidjig</strong>. 
              Currently enhancing product strategy skills at <strong>IIT Madras</strong>. Passionate about building systems 
              that solve real problems at scale.
            </p>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '4rem', flexWrap: 'wrap' }}>
              <a href="#contact" style={{
                background: 'white',
                color: '#667eea',
                padding: '1rem 2.5rem',
                borderRadius: '10px',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1.05rem',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)';
              }}>
                <Mail size={20} /> Get in Touch
              </a>
              <a href="https://github.com/Kar7avya" target="_blank" rel="noreferrer" style={{
                background: 'rgba(255,255,255,0.15)',
                color: 'white',
                padding: '1rem 2.5rem',
                borderRadius: '10px',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1.05rem',
                border: '2px solid rgba(255,255,255,0.35)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.25)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                <Github size={20} /> View GitHub
              </a>
            </div>

            {/* Achievement Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
              {achievements.map((item, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.18)',
                  backdropFilter: 'blur(12px)',
                  padding: '1.75rem',
                  borderRadius: '14px',
                  border: '1px solid rgba(255,255,255,0.25)',
                  transition: 'all 0.3s ease',
                  cursor: 'default'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.25)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.18)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  <div style={{ marginBottom: '1rem' }}>
                    {item.icon}
                  </div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.375rem', letterSpacing: '-0.01em' }}>
                    {item.metric}
                  </div>
                  <div style={{ fontSize: '0.95rem', opacity: 0.95, fontWeight: 500 }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div style={{ background: '#f8f9fa' }}>
        {/* Experience */}
        <section id="experience" style={{ padding: '6rem 2rem', background: 'white' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
              <h2 style={{
                fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                fontWeight: 800,
                marginBottom: '1rem',
                color: '#1a1a1a',
                fontFamily: 'Playfair Display, serif',
                letterSpacing: '-0.02em'
              }}>
                Professional Experience
              </h2>
              <p style={{ fontSize: '1.15rem', color: '#6b7280', maxWidth: '700px' }}>
                Delivering measurable impact through backend engineering, ML systems, and product development
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {experiences.map((exp, i) => (
                <div key={i} style={{
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '16px',
                  padding: '2.5rem',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(102, 126, 234, 0.15)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = '#667eea';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#e5e7eb';
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#1a1a1a', marginBottom: '0.625rem', letterSpacing: '-0.01em' }}>
                        {exp.role}
                      </h3>
                      <div style={{ fontSize: '1.15rem', color: '#667eea', fontWeight: 700, marginBottom: '0.5rem' }}>
                        {exp.company}
                      </div>
                      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6b7280', fontSize: '0.95rem' }}>
                          <Calendar size={16} />
                          {exp.period}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6b7280', fontSize: '0.95rem' }}>
                          <MapPin size={16} />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  <ul style={{ marginLeft: '1.5rem', marginBottom: '1.5rem', color: '#374151', lineHeight: 1.8, fontSize: '1.0625rem' }}>
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} style={{ marginBottom: '0.75rem', paddingLeft: '0.25rem' }}>{highlight}</li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap' }}>
                    {exp.tags.map((tag, idx) => (
                      <span key={idx} style={{
                        background: '#f3f4f6',
                        color: '#4b5563',
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        border: '1px solid #e5e7eb'
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" style={{ padding: '6rem 2rem', background: '#f8f9fa' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
              <h2 style={{
                fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                fontWeight: 800,
                marginBottom: '1rem',
                color: '#1a1a1a',
                fontFamily: 'Playfair Display, serif',
                letterSpacing: '-0.02em'
              }}>
                Featured Projects
              </h2>
              <p style={{ fontSize: '1.15rem', color: '#6b7280', maxWidth: '750px' }}>
                Building solutions that demonstrate technical expertise and deliver measurable business value
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
              {projects.map((project, i) => (
                <div key={i} style={{
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '16px',
                  padding: '2.25rem',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 16px 40px rgba(102, 126, 234, 0.2)';
                  e.currentTarget.style.borderColor = '#667eea';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                  e.currentTarget.style.borderColor = '#e5e7eb';
                }}>
                  <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    marginBottom: '1.5rem',
                    display: 'inline-block',
                    alignSelf: 'flex-start',
                    letterSpacing: '0.025em',
                    textTransform: 'uppercase'
                  }}>
                    {project.impact}
                  </div>

                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1a1a1a', marginBottom: '0.625rem', letterSpacing: '-0.01em' }}>
                    {project.title}
                  </h3>
                  <div style={{ fontSize: '1rem', color: '#667eea', fontWeight: 700, marginBottom: '1.25rem' }}>
                    {project.subtitle}
                  </div>
                  
                  <p style={{ color: '#4b5563', lineHeight: 1.75, marginBottom: '1.75rem', flex: 1, fontSize: '1.0625rem' }}>
                    {project.description}
                  </p>

                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {project.tech.map((tech, idx) => (
                      <span key={idx} style={{
                        background: '#f3f4f6',
                        color: '#6b7280',
                        padding: '0.375rem 0.875rem',
                        borderRadius: '6px',
                        fontSize: '0.8125rem',
                        fontWeight: 600,
                        border: '1px solid #e5e7eb'
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" style={{ padding: '6rem 2rem', background: 'white' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
              <h2 style={{
                fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                fontWeight: 800,
                marginBottom: '1rem',
                color: '#1a1a1a',
                fontFamily: 'Playfair Display, serif',
                letterSpacing: '-0.02em'
              }}>
                Technical Expertise
              </h2>
              <p style={{ fontSize: '1.15rem', color: '#6b7280', maxWidth: '700px' }}>
                Comprehensive skill set spanning backend development, machine learning, and product analytics
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
              {Object.entries(skills).map(([category, items], i) => (
                <div key={i} style={{
                  background: '#f9fafb',
                  border: '1px solid #e5e7eb',
                  borderRadius: '16px',
                  padding: '2.25rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#1a1a1a', marginBottom: '1.5rem', letterSpacing: '-0.01em' }}>
                    {category}
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem' }}>
                    {items.map((skill, idx) => (
                      <span key={idx} style={{
                        background: 'white',
                        color: '#374151',
                        padding: '0.625rem 1.125rem',
                        borderRadius: '8px',
                        fontSize: '0.9375rem',
                        fontWeight: 600,
                        border: '1px solid #e5e7eb',
                        transition: 'all 0.2s ease',
                        cursor: 'default'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#667eea';
                        e.currentTarget.style.color = 'white';
                        e.currentTarget.style.borderColor = '#667eea';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'white';
                        e.currentTarget.style.color = '#374151';
                        e.currentTarget.style.borderColor = '#e5e7eb';
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div style={{ 
              padding: '3rem', 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
              borderRadius: '16px', 
              color: 'white',
              boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)'
            }}>
              <h3 style={{ 
                fontSize: '2rem', 
                fontWeight: 800, 
                marginBottom: '2.5rem', 
                fontFamily: 'Playfair Display, serif',
                letterSpacing: '-0.02em'
              }}>
                Education & Certifications
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
                <div style={{
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(10px)',
                  padding: '2rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.25)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  <div style={{ marginBottom: '1rem' }}>
                    <GraduationCap size={32} />
                  </div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.625rem', letterSpacing: '-0.01em' }}>
                    B.Tech Information Technology
                  </div>
                  <div style={{ fontSize: '1.05rem', opacity: 0.95, marginBottom: '0.5rem', fontWeight: 600 }}>
                    Vellore Institute of Technology (VIT)
                  </div>
                  <div style={{ fontSize: '0.9375rem', opacity: 0.9, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={14} />
                    2022 - 2026 • CGPA: 7.7/10
                  </div>
                </div>
                <div style={{
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(10px)',
                  padding: '2rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.25)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  <div style={{ marginBottom: '1rem' }}>
                    <Brain size={32} />
                  </div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.625rem', letterSpacing: '-0.01em' }}>
                    Product Management Training
                  </div>
                  <div style={{ fontSize: '1.05rem', opacity: 0.95, marginBottom: '0.5rem', fontWeight: 600 }}>
                    IIT Madras
                  </div>
                  <div style={{ fontSize: '0.9375rem', opacity: 0.9, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={14} />
                    Feb 2025 - Present
                  </div>
                </div>
                <div style={{
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(10px)',
                  padding: '2rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.25)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  <div style={{ marginBottom: '1rem' }}>
                    <Award size={32} />
                  </div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.625rem', letterSpacing: '-0.01em' }}>
                    High School Education
                  </div>
                  <div style={{ fontSize: '1.05rem', opacity: 0.95, marginBottom: '0.5rem', fontWeight: 600 }}>
                    Delhi Public School
                  </div>
                  <div style={{ fontSize: '0.9375rem', opacity: 0.9 }}>
                    91.4% • Academic Excellence
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" style={{ padding: '6rem 2rem', background: '#f8f9fa' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{
                fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                fontWeight: 800,
                marginBottom: '1rem',
                color: '#1a1a1a',
                fontFamily: 'Playfair Display, serif',
                letterSpacing: '-0.02em'
              }}>
                Let's Connect
              </h2>
              <p style={{ fontSize: '1.2rem', color: '#6b7280', lineHeight: 1.7 }}>
                Open to internships, collaborations, and full-time opportunities in backend engineering, ML, and product roles
              </p>
            </div>

            <div style={{
              background: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '16px',
              padding: '3rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08)'
            }}>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1.75rem' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '0.625rem', 
                    fontWeight: 700, 
                    color: '#1f2937',
                    fontSize: '0.95rem',
                    letterSpacing: '0.01em'
                  }}>
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Your full name"
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      borderRadius: '10px',
                      border: '1px solid #d1d5db',
                      fontSize: '1rem',
                      fontFamily: 'Inter, sans-serif',
                      transition: 'all 0.3s ease',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = '#667eea';
                      e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = '#d1d5db';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.75rem' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '0.625rem', 
                    fontWeight: 700, 
                    color: '#1f2937',
                    fontSize: '0.95rem',
                    letterSpacing: '0.01em'
                  }}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="your.email@example.com"
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      borderRadius: '10px',
                      border: '1px solid #d1d5db',
                      fontSize: '1rem',
                      fontFamily: 'Inter, sans-serif',
                      transition: 'all 0.3s ease',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = '#667eea';
                      e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = '#d1d5db';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '0.625rem', 
                    fontWeight: 700, 
                    color: '#1f2937',
                    fontSize: '0.95rem',
                    letterSpacing: '0.01em'
                  }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    placeholder="Tell me about your project or opportunity..."
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      borderRadius: '10px',
                      border: '1px solid #d1d5db',
                      fontSize: '1rem',
                      fontFamily: 'Inter, sans-serif',
                      resize: 'vertical',
                      transition: 'all 0.3s ease',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = '#667eea';
                      e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = '#d1d5db';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  style={{
                    width: '100%',
                    background: formStatus === 'success' ? '#10b981' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    padding: '1.125rem',
                    borderRadius: '10px',
                    border: 'none',
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    cursor: formStatus === 'sending' ? 'not-allowed' : 'pointer',
                    opacity: formStatus === 'sending' ? 0.7 : 1,
                    transition: 'all 0.3s ease',
                    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    if (formStatus !== 'sending') {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 12px 32px rgba(102, 126, 234, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.3)';
                  }}
                >
                  {formStatus === 'sending' ? 'Sending...' : formStatus === 'success' ? '✓ Message Sent!' : 'Send Message'}
                </button>

                {formStatus === 'error' && (
                  <div style={{ 
                    marginTop: '1rem', 
                    padding: '1rem', 
                    background: '#fee2e2', 
                    color: '#991b1b',
                    borderRadius: '8px',
                    textAlign: 'center',
                    fontWeight: 600
                  }}>
                    Failed to send message. Please try again or contact me directly.
                  </div>
                )}
              </form>

              <div style={{ marginTop: '3rem', paddingTop: '2.5rem', borderTop: '1px solid #e5e7eb' }}>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                  gap: '2rem',
                  marginBottom: '2rem'
                }}>
                  <a href="mailto:kartavya11122003@gmail.com" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    color: '#1f2937',
                    textDecoration: 'none',
                    padding: '1rem',
                    background: '#f9fafb',
                    borderRadius: '10px',
                    transition: 'all 0.3s ease',
                    fontWeight: 600
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#667eea';
                    e.currentTarget.style.color = 'white';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#f9fafb';
                    e.currentTarget.style.color = '#1f2937';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}>
                    <Mail size={22} />
                    <div>
                      <div style={{ fontSize: '0.8125rem', opacity: 0.7, marginBottom: '0.125rem' }}>Email</div>
                      <div style={{ fontSize: '0.9375rem' }}>kartavya11122003@gmail.com</div>
                    </div>
                  </a>
                  <a href="tel:+917869953565" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    color: '#1f2937',
                    textDecoration: 'none',
                    padding: '1rem',
                    background: '#f9fafb',
                    borderRadius: '10px',
                    transition: 'all 0.3s ease',
                    fontWeight: 600
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#667eea';
                    e.currentTarget.style.color = 'white';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#f9fafb';
                    e.currentTarget.style.color = '#1f2937';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}>
                    <Phone size={22} />
                    <div>
                      <div style={{ fontSize: '0.8125rem', opacity: 0.7, marginBottom: '0.125rem' }}>Phone</div>
                      <div style={{ fontSize: '0.9375rem' }}>+91 78699 53565</div>
                    </div>
                  </a>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    color: '#1f2937',
                    padding: '1rem',
                    background: '#f9fafb',
                    borderRadius: '10px',
                    fontWeight: 600
                  }}>
                    <MapPin size={22} />
                    <div>
                      <div style={{ fontSize: '0.8125rem', opacity: 0.7, marginBottom: '0.125rem' }}>Location</div>
                      <div style={{ fontSize: '0.9375rem' }}>Lucknow, India</div>
                    </div>
                  </div>
                </div>

                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: '1.25rem',
                  paddingTop: '2rem',
                  borderTop: '1px solid #e5e7eb'
                }}>
                  {[
                    { href: 'https://github.com/Kar7avya', icon: <Github size={24} />, label: 'GitHub' },
                    { href: 'https://linkedin.com/in/kartavya-srivastava', icon: <Linkedin size={24} />, label: 'LinkedIn' }
                  ].map((social, idx) => (
                    <a 
                      key={idx}
                      href={social.href} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        background: '#f9fafb',
                        border: '2px solid #e5e7eb',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#4b5563',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#667eea';
                        e.currentTarget.style.borderColor = '#667eea';
                        e.currentTarget.style.color = 'white';
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '#f9fafb';
                        e.currentTarget.style.borderColor = '#e5e7eb';
                        e.currentTarget.style.color = '#4b5563';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer style={{ 
        padding: '3rem 2rem', 
        background: '#1a1a1a',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem', letterSpacing: '-0.01em' }}>
              Kartavya Srivastava
            </div>
            <p style={{ color: '#9ca3af', fontSize: '1rem' }}>
              Backend Engineer • ML Specialist • Product Strategist
            </p>
          </div>
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '2rem',
            marginBottom: '2rem',
            flexWrap: 'wrap',
            fontSize: '0.9375rem'
          }}>
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  color: '#9ca3af',
                  textDecoration: 'none',
                  fontWeight: 500,
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#667eea'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
              >
                {item}
              </a>
            ))}
          </div>

          <div style={{ 
            paddingTop: '2rem', 
            borderTop: '1px solid #374151',
            color: '#6b7280',
            fontSize: '0.9rem'
          }}>
            <p style={{ margin: 0 }}>
              © {new Date().getFullYear()} Kartavya Srivastava. All rights reserved.
            </p>
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.8125rem' }}>
              Built with React • Designed for Impact
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ExecutivePortfolio;