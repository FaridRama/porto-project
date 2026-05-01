import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projects, certificates, techStack } from '../data/portfolioData';

export default function Portfolio() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedImg, setSelectedImg] = useState(null);

  // Listen for custom events to switch tabs from other sections (e.g., About section stats)
  useEffect(() => {
    const handleTabChange = (e) => {
      if (e.detail && ['projects', 'certificates', 'tech'].includes(e.detail)) {
        setActiveTab(e.detail);
      }
    };
    window.addEventListener('changePortfolioTab', handleTabChange);
    return () => window.removeEventListener('changePortfolioTab', handleTabChange);
  }, []);

  const tabs = [
    { id: 'projects', label: 'Projects', icon: '< >' },
    { id: 'certificates', label: 'Certificates', icon: 'fa-solid fa-ribbon' },
    { id: 'tech', label: 'Tech Stack', icon: 'fa-solid fa-cubes' },
  ];

  return (
    <section id="portfolio" className="w-full py-[120px] bg-[var(--bg-section)] relative">
      <div className="max-w-[1200px] w-full mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16" data-aos="fade-up" data-aos-duration="1000">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-white)] mb-6">
            Portfolio <span className="text-[var(--primary)]">Showcase</span>
          </h2>
          <p className="text-[var(--text-gray)] max-w-2xl mx-auto text-lg leading-relaxed">
            Explore my journey through projects, certifications, and technical expertise. Each section represents a milestone in my continuous learning path.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12" data-aos="zoom-in" data-aos-duration="800">
          <div className="grid grid-cols-3 bg-[var(--bg-card)] rounded-3xl border border-white/5 p-2 w-full max-w-[800px]">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 rounded-2xl flex flex-col items-center gap-2 transition-all duration-300 ${
                  activeTab === tab.id 
                  ? 'bg-white/5 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)]' 
                  : 'text-[var(--text-muted)] hover:text-[var(--text-white)]'
                }`}
              >
                {tab.icon === '< >' ? <span className={`font-mono font-bold text-lg ${activeTab === tab.id ? 'text-[var(--primary)]' : ''}`}>&lt; &gt;</span> : <i className={`${tab.icon} text-lg ${activeTab === tab.id ? 'text-[var(--primary)]' : ''}`} />}
                <span className={`text-sm font-semibold ${activeTab === tab.id ? 'text-[var(--text-white)]' : ''}`}>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Contents */}
        <div className="min-h-[400px]">
          
          {/* TAB: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-[fadeIn_0.5s_ease-in-out]">
              {projects.map(proj => (
                <div key={proj.title} className="bg-[var(--bg-card)] border border-white/5 rounded-3xl overflow-hidden hover:border-[rgba(37,99,235,0.3)] transition-all duration-300 shadow-xl flex flex-col">
                  {/* Image */}
                  <div className="h-[250px] overflow-hidden relative group">
                    <img src={proj.image?.src} alt={proj.image?.alt || proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  {/* Content */}
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="text-2xl font-bold text-[var(--text-white)] mb-4">{proj.title}</h3>
                    <p className="text-[var(--text-gray)] text-base leading-relaxed mb-8 flex-1">{proj.description}</p>
                    <div className="flex justify-between items-center mt-auto border-t border-white/5 pt-6">
                      <a href={proj.liveDemoUrl} className="text-[var(--primary)] font-semibold text-sm hover:underline flex items-center gap-2">Live Demo <i className="fa-solid fa-arrow-up-right-from-square" /></a>
                      <button onClick={() => navigate(`/project/${proj.id}`)} className="text-[var(--text-gray)] font-semibold text-sm hover:text-[var(--text-white)] flex items-center gap-2">Details <i className="fa-solid fa-arrow-right" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: CERTIFICATES */}
          {activeTab === 'certificates' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-[fadeIn_0.5s_ease-in-out]">
              {certificates.map(cert => (
                <div key={cert.title} className="bg-[var(--bg-card)] border border-white/5 rounded-3xl overflow-hidden hover:border-[rgba(37,99,235,0.3)] transition-all">
                  <img 
                    src={cert.image?.src} alt={cert.image?.alt || cert.title} 
                    className="w-full h-[220px] object-cover cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedImg(cert)}
                  />
                  <div className="p-5 text-center">
                    <h4 className="text-base font-bold text-[var(--text-white)] mb-1">{cert.title}</h4>
                    <p className="text-sm text-[var(--text-muted)]">{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: TECH STACK */}
          {activeTab === 'tech' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 animate-[fadeIn_0.5s_ease-in-out]">
              {techStack.map(tech => (
                <div key={tech.label} className="bg-[var(--bg-card)] border border-white/5 p-8 rounded-3xl flex flex-col items-center justify-center gap-4 hover:border-[var(--primary)] hover:-translate-y-2 transition-all">
                  <i className={`fa-brands ${tech.icon} text-6xl`} style={{ color: tech.color }} />
                  <span className="text-[var(--text-white)] font-medium">{tech.label}</span>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* Image Modal */}
      {selectedImg && (
        <div className="fixed inset-0 z-[2000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer" onClick={() => setSelectedImg(null)}>
          <div className="relative max-w-5xl w-full bg-[var(--bg-card)] rounded-3xl overflow-hidden border border-white/10" onClick={e => e.stopPropagation()}>
            <button className="absolute top-4 right-4 w-12 h-12 bg-black/50 text-[var(--text-white)] rounded-full hover:bg-[var(--primary)] transition-colors z-[2001]" onClick={() => setSelectedImg(null)}>
              <i className="fa-solid fa-xmark text-xl" />
            </button>
            <img src={selectedImg.image?.src} alt={selectedImg.image?.alt || selectedImg.title} className="w-full max-h-[85vh] object-contain bg-white/5" />
          </div>
        </div>
      )}
    </section>
  );
}
