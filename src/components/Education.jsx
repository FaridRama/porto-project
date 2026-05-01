export default function Education() {
    const timeline = [
        {
            year: '2024 - Sekarang',
            school: 'SMK Wikrama Bogor',
            major: 'Jurusan: PPLG (Pengembangan Perangkat Lunak dan Gim)',
            desc: 'Mempelajari dasar-dasar pemrograman, web development, dan pengembangan perangkat lunak.',
            delay: 200,
        },
        {
            year: '2021 - 2024',
            school: 'MTS Fathan Mubina',
            major: null,
            desc: "Mendalami ilmu agama Islam, termasuk menghafal Juz 30, membaca dan memahami Al-Qur'an, serta mempelajari dan menghafal hadis sebagai dasar pembentukan karakter dan nilai kehidupan.",
            delay: 400,
        },
        {
            year: '2015 – 2021',
            school: 'MI Fathan Mubina',
            major: null,
            desc: "Mempelajari dasar-dasar pendidikan umum dan agama, dengan fokus pada kemampuan membaca Al-Qur'an, hafalan doa sehari-hari, serta pembentukan akhlak dan disiplin sejak dini.",
            delay: 600,
        },
    ];

    return (
        <section id="education" className="education-section w-full min-h-screen py-[100px] bg-gradient-to-b from-[var(--bg-card)] to-[var(--bg-dark)]">
            {/* Section Title */}
            <div className="text-center mb-[60px]" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-wide">
                    Riwayat <span className="text-[var(--primary)] [text-shadow:0_0_15px_var(--primary-glow)]">Pendidikan</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-[var(--primary)] to-transparent mx-auto mt-3 rounded-sm" />
                <p className="mt-4 text-[var(--text-gray)] text-[0.95rem] max-w-[780px] mx-auto px-[5%]">
                    Perjalanan belajar yang membentuk cara berpikir, disiplin, dan skill yang dipakai sampai sekarang.
                </p>
            </div>

            {/* Timeline */}
            <div className="edu-timeline relative max-w-[980px] w-full mx-auto px-[5%]">
                {timeline.map((item, index) => {
                    const sideClass = index % 2 === 0 ? "edu-item--left" : "edu-item--right";
                    return (
                        <article
                            key={index}
                            className={`edu-item ${sideClass}`}
                            data-aos="fade-up"
                            data-aos-duration="1000"
                            data-aos-delay={item.delay}
                        >
                            {/* Middle node */}
                            <div className="edu-node" aria-hidden="true">
                                <span className="edu-node__ring" />
                                <span className="edu-node__dot" />
                                <svg className="edu-node__icon" viewBox="0 0 24 24" fill="none">
                                    <path
                                        d="M12 3 2.5 8.2 12 13.4l9.5-5.2L12 3Z"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M5.8 10.1V15c0 .8.4 1.5 1.1 1.9 1.2.7 3.3 1.6 5.1 1.6s3.9-.9 5.1-1.6c.7-.4 1.1-1.1 1.1-1.9v-4.9"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>

                            {/* Card */}
                            <div className="edu-card">
                                <header className="edu-card__header">
                                    <div className="edu-badges">
                                        <span className="edu-badge edu-badge--year">{item.year}</span>
                                        {item.major && <span className="edu-badge edu-badge--major">{item.major}</span>}
                                    </div>
                                    <h3 className="edu-title">{item.school}</h3>
                                </header>

                                <p className="edu-desc">{item.desc}</p>

                                <div className="edu-card__shine" aria-hidden="true" />
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
