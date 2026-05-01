import { useState, useEffect } from "react";
import UnicornScene from "unicornstudio-react";

export default function Hero() {
  const texts = [
    "Network & Telecom Student",
    "Frontend Enthusiast",
    "Web Developer",
    "Tech Explorer",
  ];
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = texts[textIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(currentWord.substring(0, displayText.length + 1));
          if (displayText.length + 1 === currentWord.length) {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          setDisplayText(currentWord.substring(0, displayText.length - 1));
          if (displayText.length === 0) {
            setIsDeleting(false);
            setTextIndex((prev) => (prev + 1) % texts.length);
          }
        }
      },
      isDeleting ? 50 : 100,
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex]);

  return (
    <section
      id="home"
      className="w-full min-h-screen flex items-center relative overflow-hidden bg-[var(--bg-section)]"
    >
      {/* ====== UNICORN STUDIO BACKGROUND ====== */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[100vw] h-[62.5vw] min-w-[160vh] min-h-[100vh]" style={{ left: '20%' }}>
          <UnicornScene
            projectId="AJNpkwMIKRK0KN157zX4"
            width="1440px"
            height="900px"
            scale={1}
            dpi={1.5}
            sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@2.1.11/dist/unicornStudio.umd.js"
          />
        </div>
      </div>

      {/* ====== OVERLAY GRADIENTS TO BLEND WITH DARK THEME ====== */}
      {/* Left gradient — strong, for text readability */}
      <div className="absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-[var(--bg-section)] via-[var(--bg-section)]/90 to-transparent pointer-events-none z-[2]" />

      {/* Top gradient */}
      <div className="absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-[var(--bg-section)] to-transparent pointer-events-none z-[2]" />

      {/* Bottom gradient */}
      <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[var(--bg-section)] to-transparent pointer-events-none z-[2]" />

      {/* Right gradient — subtle fade */}
      <div className="absolute inset-y-0 right-0 w-[15%] bg-gradient-to-l from-[var(--bg-section)]/80 to-transparent pointer-events-none z-[2]" />

      {/* Overall dark tint to darken the scene */}
      <div className="absolute inset-0 bg-[var(--bg-section)]/30 pointer-events-none z-[1]" />

      {/* Ambient red glow (top-left) */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-blue-700/15 blur-[120px] pointer-events-none z-[3]" />

      {/* ====== HERO CONTENT ====== */}
      <div className="max-w-[1200px] w-full mx-auto px-6 relative z-10 pt-[100px]">
        <div
          className="flex flex-col items-start text-left max-w-xl"
          data-aos="fade-right"
          data-aos-duration="1500"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(37,99,235,0.1)] border border-[rgba(37,99,235,0.3)] mb-8 text-sm font-medium text-[var(--primary)] shadow-[0_0_15px_rgba(37,99,235,0.2)]">
            <i className="fa-solid fa-wand-magic-sparkles" />
            <span>Ready to Innovate</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-2 text-[var(--text-white)] drop-shadow-lg">
            Frontend
          </h1>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-[var(--primary)] drop-shadow-[0_0_20px_rgba(37,99,235,0.4)]">
            Developer
          </h1>

          <div className="text-xl sm:text-2xl font-medium mb-6 text-[var(--text-white)]/90 h-[32px] sm:h-[40px]">
            {displayText}
            <span className="text-[var(--primary)] animate-pulse">|</span>
          </div>

          <p className="text-[var(--text-gray)] text-base sm:text-lg mb-8 max-w-md leading-relaxed">
            Menciptakan Website Yang Inovatif, Fungsional, dan User-Friendly
            untuk Solusi Digital.
          </p>

          {/* Tech Pills */}
          <div className="flex flex-wrap gap-3 mb-10">
            {["React", "Javascript", "Node.js", "Tailwind"].map((tech) => (
              <span
                key={tech}
                className="px-5 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-[var(--text-gray)] hover:border-[var(--primary)] hover:text-[var(--text-white)] transition-colors cursor-default backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mb-10 w-full lg:w-auto">
            <button
              onClick={() =>
                document
                  .getElementById("portfolio")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-3 py-3 px-8 bg-white/5 border border-white/10 text-[var(--text-white)] rounded-xl text-sm font-semibold transition-all duration-300 hover:border-[var(--primary)] hover:bg-[rgba(37,99,235,0.1)] backdrop-blur-sm"
            >
              Projects <i className="fa-solid fa-arrow-up-right-from-square" />
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-3 py-3 px-8 bg-[var(--bg-card)]/80 border border-white/10 text-[var(--text-white)] rounded-xl text-sm font-semibold transition-all duration-300 hover:border-[var(--primary)] shadow-lg backdrop-blur-sm"
            >
              Contact <i className="fa-regular fa-envelope" />
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/FaridRama"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[var(--bg-card)]/80 border border-white/5 text-[var(--text-gray)] transition-all hover:bg-[rgba(37,99,235,0.1)] hover:text-[var(--primary)] hover:border-[var(--primary)] shadow-md backdrop-blur-sm"
            >
              <i className="fa-brands fa-github text-xl" />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[var(--bg-card)]/80 border border-white/5 text-[var(--text-gray)] transition-all hover:bg-[rgba(37,99,235,0.1)] hover:text-[var(--primary)] hover:border-[var(--primary)] shadow-md backdrop-blur-sm"
            >
              <i className="fa-brands fa-linkedin-in text-xl" />
            </a>
            <a
              href="https://instagram.com/frdddd._/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[var(--bg-card)]/80 border border-white/5 text-[var(--text-gray)] transition-all hover:bg-[rgba(37,99,235,0.1)] hover:text-[var(--primary)] hover:border-[var(--primary)] shadow-md backdrop-blur-sm"
            >
              <i className="fa-brands fa-instagram text-xl" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
