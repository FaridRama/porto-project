export default function Footer() {
    return (
        <footer className="bg-[var(--bg-card)] text-white text-center border-t border-[rgba(211,3,3,0.1)]">
            {/* Footer Top */}
            <div className="flex flex-col md:flex-row justify-evenly text-left md:text-left text-center items-center md:items-start flex-wrap gap-[25px] md:gap-[30px] px-[5%] py-[40px] md:py-[50px]">
                <div>
                    <h4 className="text-base mb-[15px] text-[var(--primary)] font-semibold">Special Thanks To:</h4>
                    <ul>
                        <li className="text-[var(--text-gray)] py-1 text-sm">SMK WIKRAMA BOGOR</li>
                        <li className="text-[var(--text-gray)] py-1 text-sm">W3School</li>
                        <li className="text-[var(--text-gray)] py-1 text-sm">Sandhika Galih / WPU</li>
                        <li className="text-[var(--text-gray)] py-1 text-sm">Blender Guru</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-base mb-[15px] text-[var(--primary)] font-semibold">Contact:</h4>
                    <ul>
                        <li className="py-1 text-sm">
                            <a href="https://wa.me/6281211909519" target="_blank" rel="noopener noreferrer" className="text-[var(--text-gray)] transition-all duration-300 hover:text-[var(--primary)]">WhatsApp</a>
                        </li>
                        <li className="py-1 text-sm">
                            <a href="https://www.instagram.com/frdddd._/" target="_blank" rel="noopener noreferrer" className="text-[var(--text-gray)] transition-all duration-300 hover:text-[var(--primary)]">Instagram</a>
                        </li>
                        <li className="py-1 text-sm">
                            <a href="https://github.com/FaridRama" target="_blank" rel="noopener noreferrer" className="text-[var(--text-gray)] transition-all duration-300 hover:text-[var(--primary)]">GitHub</a>
                        </li>
                        <li className="py-1 text-sm">
                            <a href="https://www.linkedin.com/in/muhammad-farid-ramadhan-894a4a329/" target="_blank" rel="noopener noreferrer" className="text-[var(--text-gray)] transition-all duration-300 hover:text-[var(--primary)]">LinkedIn</a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-base mb-[15px] text-[var(--primary)] font-semibold">Software I Use:</h4>
                    <ul>
                        <li className="text-[var(--text-gray)] py-1 text-sm">Visual Studio Code</li>
                        <li className="text-[var(--text-gray)] py-1 text-sm">Blender</li>
                        <li className="text-[var(--text-gray)] py-1 text-sm">Alight Motion</li>
                        <li className="text-[var(--text-gray)] py-1 text-sm">CapCut</li>
                    </ul>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="py-5 bg-[var(--bg-dark)] border-t border-white/5">
                <p className="text-[0.85rem] text-[var(--text-gray)]">
                    &copy; 2026{' '}
                    <a href="#" className="text-[var(--primary)] font-semibold transition-all duration-300 hover:[text-shadow:0_0_8px_var(--primary-glow)]">
                        Muhammad Farid Ramadhan
                    </a>{' '}
                    | PPLG XI-2
                </p>
            </div>
        </footer>
    );
}
