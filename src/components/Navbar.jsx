import { useState, useEffect } from "react";

export default function Navbar({ isDark, setIsDark }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "portfolio", label: "Portfolio" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = document.querySelectorAll("section");
      let current = "home";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id");
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-[1000] px-4 sm:px-6 pt-4 flex justify-center transition-all duration-300">
      <nav
        className={`
          w-full max-w-[1100px] h-[65px] flex justify-between items-center px-6 rounded-2xl transition-all duration-300
          ${
            scrolled
              ? "bg-[var(--bg-navbar)] backdrop-blur-md border border-[var(--bg-navbar-border)] shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
              : "bg-transparent border border-transparent"
          }
        `}
      >
        {/* Logo */}
        <div className="text-[var(--text-white)] text-xl md:text-2xl font-bold whitespace-nowrap tracking-wide">
          Farid
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex flex-row items-center gap-1">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`
                  text-sm font-medium py-2 px-4 rounded-xl transition-all duration-300
                  ${
                    activeSection === item.id
                      ? "text-[var(--text-white)] bg-[var(--primary)]/15 shadow-[inset_0_0_10px_rgba(37,99,235,0.1)]"
                      : "text-[var(--text-gray)] hover:text-[var(--text-white)] hover:bg-[var(--primary)]/10"
                  }
                `}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side: Theme Toggle + Hamburger */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            className="theme-toggle"
            onClick={() => setIsDark(!isDark)}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? (
              <i className="fa-solid fa-sun text-sm" />
            ) : (
              <i className="fa-solid fa-moon text-sm" />
            )}
          </button>

          {/* Hamburger */}
          <div
            className="flex md:hidden flex-col gap-1.5 cursor-pointer p-2 z-[1001]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              className={`block w-6 h-[2px] bg-[var(--text-white)] rounded-sm transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[8px]" : ""}`}
            />
            <span
              className={`block w-6 h-[2px] bg-[var(--text-white)] rounded-sm transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-[2px] bg-[var(--text-white)] rounded-sm transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[8px]" : ""}`}
            />
          </div>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div className="absolute top-[80px] left-0 w-full px-4 md:hidden">
            <ul className="flex flex-col bg-[var(--bg-navbar)] backdrop-blur-xl border border-[var(--bg-navbar-border)] rounded-2xl py-4 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`
                      block text-center text-sm font-medium py-3 px-5 transition-all duration-300 m-2 rounded-xl
                      ${
                        activeSection === item.id
                          ? "text-[var(--text-white)] bg-[var(--primary)]/15"
                          : "text-[var(--text-gray)] hover:text-[var(--text-white)] hover:bg-[var(--primary)]/10"
                      }
                    `}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
