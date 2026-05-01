import { useEffect } from 'react';
import { useParams, useNavigate, Link, useOutletContext } from 'react-router-dom';
import { projects } from '../data/portfolioData';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);
  const { isDark, setIsDark } = useOutletContext() || {};

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top when opening
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[var(--bg-section)] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-[var(--text-white)] text-3xl font-bold mb-4">Project not found</h1>
          <Link to="/" className="text-[var(--primary)] hover:underline">Go back home</Link>
        </div>
      </div>
    );
  }

  return (
    <section className="w-full min-h-screen bg-[var(--bg-section)] py-[100px] text-[var(--text-white)]">
      <div className="max-w-[1200px] w-full mx-auto px-6">
        
        {/* Top Header: Breadcrumb & Theme Toggle */}
        <div className="flex items-center justify-between mb-12">
          {/* Breadcrumb & Back */}
          <div className="flex items-center gap-4 text-sm text-[var(--text-gray)]">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 border border-[var(--bg-navbar-border)] px-4 py-2 rounded-xl hover:bg-[var(--bg-dark)] hover:text-[var(--text-white)] transition-all group"
            >
              <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform" /> Back
            </button>
            <span className="hidden sm:inline">Projects</span>
            <i className="fa-solid fa-chevron-right text-xs opacity-50 hidden sm:inline" />
            <span className="text-[var(--text-white)] font-medium truncate max-w-[200px]">{project.title}</span>
          </div>

          {/* Theme Toggle Button */}
          {setIsDark && (
            <button
              className="theme-toggle shadow-md bg-[var(--bg-card)]"
              onClick={() => setIsDark(!isDark)}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <i className="fa-solid fa-sun text-sm" />
              ) : (
                <i className="fa-solid fa-moon text-sm" />
              )}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: Info */}
          <div data-aos="fade-right" data-aos-duration="1000">
            <h1 className="text-5xl md:text-6xl font-black mb-4 leading-tight">{project.title}</h1>
            <div className="w-16 h-1.5 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-light)] rounded-full mb-8 shadow-[0_0_15px_var(--primary-glow)]" />
            
            <p className="text-[var(--text-gray)] text-lg leading-relaxed mb-10">
              {project.descriptionLong || project.description}
            </p>

            {/* Stats */}
            <div className="flex gap-4 mb-10">
              <div className="flex-1 bg-[var(--bg-card)] border border-[var(--bg-navbar-border)] rounded-2xl p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--bg-dark)] flex items-center justify-center text-[var(--primary)]">
                  <i className="fa-solid fa-code" />
                </div>
                <div>
                  <div className="text-xl font-bold text-[var(--text-white)] leading-none mb-1">{project.totalTechnologies}</div>
                  <div className="text-xs text-[var(--text-muted)]">Total Teknologi</div>
                </div>
              </div>
              <div className="flex-1 bg-[var(--bg-card)] border border-[var(--bg-navbar-border)] rounded-2xl p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--bg-dark)] flex items-center justify-center text-[var(--primary)]">
                  <i className="fa-solid fa-layer-group" />
                </div>
                <div>
                  <div className="text-xl font-bold text-[var(--text-white)] leading-none mb-1">{project.totalKeyFeatures}</div>
                  <div className="text-xs text-[var(--text-muted)]">Fitur Utama</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-12">
              <a href={project.liveDemoUrl} className="flex items-center gap-2 border border-[var(--bg-navbar-border)] px-6 py-3 rounded-xl hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all font-medium">
                <i className="fa-solid fa-arrow-up-right-from-square" /> Live Demo
              </a>
              <a href={project.repositoryUrl} className="flex items-center gap-2 border border-[var(--bg-navbar-border)] px-6 py-3 rounded-xl hover:border-white/30 transition-all font-medium">
                <i className="fa-brands fa-github text-lg" /> Github
              </a>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
                <i className="fa-solid fa-code text-[var(--primary)]" /> Technologies Used
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.technologiesUsed?.map(tech => (
                  <span key={tech} className="px-4 py-2 bg-[var(--bg-card)] border border-[var(--bg-navbar-border)] rounded-xl text-sm text-[var(--text-gray)] hover:text-[var(--text-white)] hover:border-[var(--primary)] transition-colors">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Image & Features */}
          <div data-aos="fade-left" data-aos-duration="1000">
            {/* Image Box */}
            <div className="bg-[var(--bg-card)] border border-[var(--bg-navbar-border)] p-2 rounded-3xl mb-8 relative">
              <div className="absolute inset-0 bg-[#a066ff] blur-[100px] opacity-[0.05] -z-10 rounded-full" />
              <img src={project.image?.src} alt={project.image?.alt || project.title} className="w-full h-auto rounded-2xl object-cover" />
            </div>

            {/* Key Features */}
            <div className="bg-[var(--bg-card)] border border-[var(--bg-navbar-border)] p-8 rounded-3xl">
              <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
                <i className="fa-regular fa-star text-[var(--primary)]" /> Key Features
              </h3>
              <ul className="space-y-4">
                {project.keyFeatures?.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-4 text-[var(--text-gray)]">
                    <span className="w-2 h-2 rounded-full bg-[var(--primary)] mt-2 shrink-0 shadow-[0_0_8px_var(--primary-glow)]" />
                    <span className="leading-relaxed">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
