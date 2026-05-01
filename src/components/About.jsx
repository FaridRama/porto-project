import aboutImg from "../assets/img/foto-1.png";
import { projects, certificates } from "../data/portfolioData";

export default function About() {
  const stats = [
    {
      value: projects.length,
      title: "TOTAL PROJECTS",
      desc: "Innovative web solutions crafted",
      icon: "< >",
    },
    {
      value: certificates.length,
      title: "CERTIFICATES",
      desc: "Professional skills validated",
      icon: "fa-solid fa-ribbon",
    },
    {
      value: "4",
      title: "YEARS OF EXPERIENCE",
      desc: "Continuous learning journey",
      icon: "fa-solid fa-globe",
    },
  ];

  return (
    <section
      id="about"
      className="w-full py-[120px] bg-[var(--bg-section)] relative overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />

      <div className="max-w-[1200px] w-full mx-auto px-6 relative z-10">
        {/* Section Heading Center (Ekizr style) */}
        <div
          className="text-center mb-20"
          data-aos="fade-down"
          data-aos-duration="1000"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold text-[var(--primary)] inline-block mb-4">
            About Me
          </h2>
          <div className="flex items-center justify-center gap-4 text-[var(--text-gray)]">
            <i className="fa-solid fa-wand-magic-sparkles text-sm opacity-60" />
            <p className="text-lg md:text-xl font-medium tracking-wide">
              Transforming ideas into digital experiences
            </p>
            <i className="fa-solid fa-wand-magic-sparkles text-sm opacity-60" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center mb-20">
          {/* Main Bio Left */}
          <div data-aos="fade-right" data-aos-duration="1000">
            <h3 className="text-3xl md:text-4xl font-bold text-[var(--primary)] mb-2">
              Hello, I'm
            </h3>
            <h3 className="text-4xl md:text-5xl font-extrabold text-[var(--text-white)] mb-6">
              Muhammad Farid Ramadhan
            </h3>

            <p className="text-[var(--text-gray)] text-lg leading-relaxed mb-8">
              Saya adalah siswa SMK jurusan Pengembangan Perangkat Lunak dan Gim
              yang berfokus pada pengembangan Front-End. Saya berfokus pada
              penciptaan pengalaman digital yang menarik dan selalu berupaya
              memberikan solusi terbaik dalam setiap proyek yang saya kerjakan.
            </p>

            <blockquote className="bg-[var(--bg-card)] border border-white/5 rounded-2xl p-6 mb-10 text-[var(--text-gray)] italic border-l-4 border-l-[var(--primary)] relative shadow-lg">
              <i className="fa-solid fa-quote-left absolute top-4 left-4 text-[var(--primary)] opacity-10 text-4xl" />
              <span className="relative z-10">
                "Leveraging AI as a professional tool, not a replacement."
              </span>
            </blockquote>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => alert("CV belum tersedia")}
                className="flex items-center gap-3 py-3.5 px-8 bg-gradient-to-r from-[var(--primary)] to-[#3b82f6] text-[var(--text-white)] rounded-xl text-sm font-semibold transition-transform hover:-translate-y-1 shadow-[0_4px_20px_rgba(37,99,235,0.3)]"
              >
                <i className="fa-regular fa-file-lines text-lg" /> Download CV
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("portfolio")
                    .scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center gap-3 py-3.5 px-8 bg-transparent border border-white/20 text-[var(--text-white)] hover:text-[var(--primary)] hover:border-[var(--primary)] rounded-xl text-sm font-semibold transition-colors duration-300"
              >
                <span className="font-mono font-bold">&lt; &gt;</span> View
                Projects
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div
            className="flex justify-center"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            <div className="relative w-[320px] h-[320px] md:w-[450px] md:h-[450px]">
              {/* Outer Glow */}
              <div className="absolute inset-[-10%] bg-[var(--primary)] rounded-full blur-[90px] opacity-20" />
              <div className="absolute inset-[-5%] bg-gradient-to-tr from-[#9d4edd] to-[var(--primary)] rounded-full blur-[60px] opacity-10" />

              <img
                src={aboutImg}
                alt="Muhammad Farid Ramadhan"
                className="w-full h-full object-cover rounded-full border border-white/10 relative z-10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              onClick={() => {
                if (stat.title === "TOTAL PROJECTS") {
                  document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
                  window.dispatchEvent(new CustomEvent("changePortfolioTab", { detail: "projects" }));
                } else if (stat.title === "CERTIFICATES") {
                  document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
                  window.dispatchEvent(new CustomEvent("changePortfolioTab", { detail: "certificates" }));
                } else if (stat.title === "YEARS OF EXPERIENCE") {
                  document.getElementById("education")?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="bg-[var(--bg-card)] border border-white/5 rounded-3xl p-8 relative overflow-hidden group hover:border-[var(--primary)] hover:-translate-y-1 transition-all duration-300 shadow-xl cursor-pointer"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="w-12 h-12 rounded-full bg-[var(--primary)] flex items-center justify-center text-white text-xl shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                  {stat.icon === "< >" ? (
                    <span className="font-mono font-bold text-white">
                      &lt; &gt;
                    </span>
                  ) : (
                    <i className={`${stat.icon} text-white`} />
                  )}
                </div>
                <div className="text-5xl font-extrabold text-[var(--text-white)] group-hover:text-[var(--primary)] transition-colors duration-300 drop-shadow-md">
                  {stat.value}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-[var(--text-muted)] tracking-wider mb-2">
                  {stat.title}
                </h4>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-[var(--text-gray)]">{stat.desc}</p>
                  <i className="fa-solid fa-arrow-right text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity -rotate-45" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
