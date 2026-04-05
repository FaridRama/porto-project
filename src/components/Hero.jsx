import { useState, useEffect } from 'react';
import heroImg from '../assets/img/foto-1.jpg';

export default function Hero() {
    const texts = ['STUDENT', 'GAMER', 'PROGRAMMER', 'WEB DEVELOPER'];
    const [displayText, setDisplayText] = useState('');
    const [textIndex, setTextIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = texts[textIndex];

        const timeout = setTimeout(() => {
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
        }, isDeleting ? 50 : 100);

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, textIndex]);

    const socialLinks = [
        { href: 'https://www.linkedin.com/in/muhammad-farid-ramadhan-894a4a329/', icon: 'fa-brands fa-linkedin', label: 'LinkedIn' },
        { href: 'https://github.com/FaridRama', icon: 'fa-brands fa-github', label: 'GitHub' },
        { href: 'https://wa.me/6281211909519', icon: 'fa-brands fa-whatsapp', label: 'WhatsApp' },
        { href: 'https://www.instagram.com/frdddd._/', icon: 'fa-brands fa-instagram', label: 'Instagram' },
        { href: 'https://www.tiktok.com/@fariiidd_11', icon: 'fa-brands fa-tiktok', label: 'TikTok' },
        { href: 'https://www.youtube.com/watch?v=8m1qRtvrhbI', icon: 'fa-brands fa-youtube', label: 'YouTube' },
    ];

    return (
        <section id="home" className="w-full min-h-screen flex items-center pt-[70px]">
            <div className="max-w-[1400px] w-full mx-auto px-[5%] flex flex-col-reverse md:flex-row justify-between items-center gap-10 text-center md:text-left">
                {/* Content */}
                <div className="text-white flex-1 min-w-0">
                    <h1 className="text-[clamp(1.4rem,3vw,2.2rem)] mb-[5px]">
                        Hey I'm <span className="font-bold text-[var(--primary)] [text-shadow:0_0_15px_var(--primary-glow)]">Farid</span>
                    </h1>

                    <div className="text-[clamp(1.2rem,3vw,2.5rem)] font-bold mb-2.5">
                        I'm a{' '}
                        <span className="text-[var(--primary)] [text-shadow:0_0_10px_var(--primary)]">{displayText}</span>
                        <span className="text-[var(--primary)] animate-[blink_0.7s_infinite]">|</span>
                    </div>

                    <p className="text-[clamp(0.85rem,1.5vw,1rem)] my-2.5 text-[var(--text-gray)]">
                        Welcome to my portfolio website
                    </p>

                    {/* Social Links */}
                    <div className="flex flex-wrap gap-2.5 my-5 justify-center md:justify-start">
                        {socialLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={link.label}
                                className="w-[2.8rem] h-[2.8rem] flex items-center justify-center bg-transparent border-2 border-[var(--primary)] rounded-full text-[var(--primary)] text-[1.3rem] transition-all duration-300 hover:scale-[1.2] hover:drop-shadow-[0_0_10px_var(--primary)] hover:text-white hover:bg-[var(--primary)]"
                            >
                                <i className={link.icon} />
                            </a>
                        ))}
                    </div>

                    {/* Download CV */}
                    <div>
                        <button
                            onClick={() => alert('CV belum tersedia')}
                            className="py-3 px-9 mt-2.5 bg-gradient-to-br from-[var(--primary)] to-[#ff2020] text-white border-none text-base font-semibold rounded-lg cursor-pointer transition-all duration-300 shadow-[0_4px_20px_var(--primary-glow)] hover:scale-105 hover:shadow-[0_6px_30px_var(--primary-glow)] mx-auto md:mx-0"
                        >
                            Download CV
                        </button>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="shrink-0 w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] lg:w-[350px] lg:h-[350px] rounded-full overflow-hidden shadow-[0_0_50px_var(--primary-glow)] border-[3px] border-[rgba(211,3,3,0.3)] hover:animate-[float_2s_ease-in-out_infinite]">
                    <img src={heroImg} alt="Foto Muhammad Farid Ramadhan" className="w-full h-full object-cover" />
                </div>
            </div>
        </section>
    );
}
