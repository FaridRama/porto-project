import { useState, useEffect } from 'react';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [scrolled, setScrolled] = useState(false);

    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'skills', label: 'Skills' },
        { id: 'education', label: 'Education' },
        { id: 'projects', label: 'Projects' },
        { id: 'achievement', label: 'Achievement' },
        { id: 'contact', label: 'Contact' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            const sections = document.querySelectorAll('section');
            let current = 'home';
            sections.forEach((section) => {
                const sectionTop = section.offsetTop - 100;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, id) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setMenuOpen(false);
    };

    return (
        <header className="fixed top-0 left-0 w-full z-[1000] transition-all duration-300">
            <nav
                className="w-full h-[70px] backdrop-blur-[10px] border-b border-[rgba(211,3,3,0.1)]"
                style={{
                    background: scrolled ? 'rgba(0,0,0,0.95)' : 'rgba(0,0,0,0.7)',
                    boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.5)' : 'none',
                }}
            >
                <div className="max-w-[1400px] w-full h-full mx-auto flex justify-between items-center px-[30px]">
                    {/* Logo */}
                    <div className="text-white text-2xl font-bold whitespace-nowrap">
                        Muhammad Far<span className="text-[var(--primary)] [text-shadow:0_0_10px_var(--primary)]">id Ramadhan</span>
                    </div>

                    {/* Desktop Nav - always horizontal on md+ */}
                    <ul
                        className={`
              hidden md:flex md:flex-row md:items-center md:gap-[5px] md:static md:w-auto md:bg-transparent md:backdrop-blur-none md:p-0 md:border-none
            `}
                    >
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    onClick={(e) => handleNavClick(e, item.id)}
                                    className={`
                    text-[0.95rem] font-medium py-2 px-4 rounded-md whitespace-nowrap transition-all duration-300
                    ${activeSection === item.id
                                            ? 'text-white bg-[rgba(211,3,3,0.15)]'
                                            : 'text-[var(--text-gray)] hover:text-white hover:bg-[rgba(211,3,3,0.15)]'
                                        }
                  `}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Mobile Nav - only shows when menuOpen */}
                    {menuOpen && (
                        <ul className="flex flex-col fixed top-[70px] left-0 w-full bg-[rgba(0,0,0,0.95)] backdrop-blur-[15px] py-5 border-b border-[rgba(211,3,3,0.2)] z-[999]">
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <a
                                        href={`#${item.id}`}
                                        onClick={(e) => handleNavClick(e, item.id)}
                                        className={`
                      block text-center text-base font-medium py-3.5 px-5 transition-all duration-300
                      ${activeSection === item.id
                                                ? 'text-white bg-[rgba(211,3,3,0.15)]'
                                                : 'text-[var(--text-gray)] hover:text-white hover:bg-[rgba(211,3,3,0.15)]'
                                            }
                    `}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}

                    {/* Hamburger - only on mobile */}
                    <div
                        className="flex md:hidden flex-col gap-[5px] cursor-pointer p-[5px] z-[1001]"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <span className={`block w-7 h-[3px] bg-white rounded-sm transition-all duration-300 ${menuOpen ? 'rotate-45 translate-x-[5px] translate-y-[6px]' : ''}`} />
                        <span className={`block w-7 h-[3px] bg-white rounded-sm transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                        <span className={`block w-7 h-[3px] bg-white rounded-sm transition-all duration-300 ${menuOpen ? '-rotate-45 translate-x-[5px] -translate-y-[6px]' : ''}`} />
                    </div>
                </div>
            </nav>
        </header>
    );
}
