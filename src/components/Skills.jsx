import { useEffect, useRef } from 'react';

export default function Skills() {
    const skillsRef = useRef(null);

    const hardSkills = [
        { name: 'HTML', level: 85 },
        { name: 'CSS', level: 75 },
        { name: 'JavaScript', level: 60 },
        { name: 'PHP', level: 50 },
        { name: 'React JS', level: 55 },
        { name: 'Git & GitHub', level: 65 },
    ];

    const softSkills = [
        { icon: 'fa-solid fa-users', title: 'Teamwork', desc: 'Dapat bekerja sama dalam tim dengan baik' },
        { icon: 'fa-solid fa-lightbulb', title: 'Problem Solving', desc: 'Mampu menganalisis dan memecahkan masalah' },
        { icon: 'fa-solid fa-comments', title: 'Communication', desc: 'Komunikasi yang baik dan jelas' },
        { icon: 'fa-solid fa-clock', title: 'Time Management', desc: 'Mengatur waktu dengan efisien' },
        { icon: 'fa-solid fa-brain', title: 'Critical Thinking', desc: 'Berpikir kritis dan analitis' },
        { icon: 'fa-solid fa-arrows-rotate', title: 'Adaptability', desc: 'Cepat beradaptasi dengan hal baru' },
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const bars = entry.target.querySelectorAll('.skill-progress');
                        bars.forEach((bar) => {
                            const width = bar.getAttribute('data-width');
                            bar.style.width = width + '%';
                        });
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (skillsRef.current) {
            observer.observe(skillsRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section id="skills" className="w-full min-h-screen py-[100px] bg-[var(--bg-card)]">
            {/* Section Title */}
            <div className="text-center mb-[60px]" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-wide">
                    My <span className="text-[var(--primary)] [text-shadow:0_0_15px_var(--primary-glow)]">Skills</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-[var(--primary)] to-transparent mx-auto mt-3 rounded-sm" />
            </div>

            <div ref={skillsRef} className="max-w-[1100px] w-full mx-auto px-[5%] grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[50px]">
                {/* Hard Skills */}
                <div data-aos="fade-right" data-aos-duration="1500">
                    <h3 className="text-[1.4rem] mb-[25px] text-[var(--text-white)]">
                        <i className="fa-solid fa-code text-[var(--primary)] mr-2" /> Hard Skills
                    </h3>
                    {hardSkills.map((skill) => (
                        <div key={skill.name} className="mb-5">
                            <div className="flex justify-between mb-2 text-sm text-[var(--text-gray)]">
                                <span>{skill.name}</span>
                                <span>{skill.level}%</span>
                            </div>
                            <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                                <div className="skill-progress" data-width={skill.level} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Soft Skills */}
                <div data-aos="fade-left" data-aos-duration="1500">
                    <h3 className="text-[1.4rem] mb-[25px] text-[var(--text-white)]">
                        <i className="fa-solid fa-people-group text-[var(--primary)] mr-2" /> Soft Skills
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-[15px]">
                        {softSkills.map((skill) => (
                            <div
                                key={skill.title}
                                className="bg-white/[0.03] border border-[rgba(37,99,235,0.1)] rounded-xl p-5 text-center transition-all duration-300 hover:-translate-y-[5px] hover:border-[var(--primary)] hover:shadow-[0_5px_20px_rgba(37,99,235,0.15)]"
                            >
                                <i className={`${skill.icon} text-[1.8rem] text-[var(--primary)] mb-2.5 block`} />
                                <h4 className="text-[0.95rem] mb-1.5 font-semibold">{skill.title}</h4>
                                <p className="text-xs text-[var(--text-muted)] leading-[1.4]">{skill.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
