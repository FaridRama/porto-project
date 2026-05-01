import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-[var(--bg-card)] text-[var(--text-white)] text-center border-t border-[rgba(37,99,235,0.1)]">
            {/* Footer Bottom */}
            <div className="py-5 bg-[var(--bg-dark)] border-t border-white/5 relative">
                <p className="text-[0.85rem] text-[var(--text-gray)]">
                    &copy; 2026{' '}
                    <a href="#" className="text-[var(--primary)] font-semibold transition-all duration-300 hover:[text-shadow:0_0_8px_var(--primary-glow)]">
                        Farid.
                    </a>{' '}
                    All Rights Reserved.
                </p>

                {/* Secret access (nyaris tidak terlihat) */}
                <Link
                    to="/vault/comments"
                    aria-label="Open comments vault"
                    className="
                        absolute right-2 bottom-2
                        w-3 h-3 rounded-full
                        bg-[var(--text-white)]
                        opacity-[0.03]
                        hover:opacity-[0.18]
                        focus:opacity-[0.25]
                        transition-opacity
                        outline-none
                    "
                    title="."
                />
            </div>
        </footer>
    );
}
