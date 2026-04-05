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
        <section id="education" className="w-full min-h-screen py-[100px] bg-gradient-to-b from-[var(--bg-card)] to-[var(--bg-dark)]">
            {/* Section Title */}
            <div className="text-center mb-[60px]" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-wide">
                    Riwayat <span className="text-[var(--primary)] [text-shadow:0_0_15px_var(--primary-glow)]">Pendidikan</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-[var(--primary)] to-transparent mx-auto mt-3 rounded-sm" />
            </div>

            {/* Timeline */}
            <div className="timeline relative max-w-[700px] w-full mx-auto pl-10 px-[5%]">
                {timeline.map((item, index) => (
                    <div
                        key={index}
                        className="relative mb-10"
                        data-aos="fade-up" data-aos-duration="1000" data-aos-delay={item.delay}
                    >
                        {/* Dot */}
                        <div className="absolute -left-[34px] top-[5px] w-4 h-4 bg-[var(--primary)] rounded-full shadow-[0_0_12px_var(--primary-glow)] border-[3px] border-[var(--bg-dark)]" />

                        {/* Content */}
                        <div className="bg-[var(--bg-card)] border border-[rgba(211,3,3,0.1)] rounded-xl p-[25px] transition-all duration-300 hover:border-[var(--primary)] hover:shadow-[0_5px_20px_rgba(211,3,3,0.1)]">
                            <span className="inline-block bg-gradient-to-br from-[var(--primary)] to-[#ff2020] text-white py-1 px-3.5 rounded-full text-[0.8rem] font-semibold mb-2.5">
                                {item.year}
                            </span>
                            <h3 className="text-[1.2rem] mb-[5px] font-semibold">{item.school}</h3>
                            {item.major && (
                                <p className="text-[var(--primary)] font-medium text-sm mb-[5px]">{item.major}</p>
                            )}
                            <p className="text-[var(--text-gray)] text-[0.85rem] leading-[1.6]">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
