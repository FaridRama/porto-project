import aboutImg from '../assets/img/foto-2.jpg';

export default function About() {
    const infoItems = [
        { icon: 'fa-solid fa-user', label: 'Nama', value: 'Muhammad Farid Ramadhan' },
        { icon: 'fa-solid fa-school', label: 'Sekolah', value: 'SMK Wikrama Bogor' },
        { icon: 'fa-solid fa-laptop-code', label: 'Jurusan', value: 'PPLG (Pengembangan Perangkat Lunak dan Gim)' },
        { icon: 'fa-solid fa-location-dot', label: 'Lokasi', value: 'Bogor, Indonesia' },
    ];

    return (
        <section id="about" className="w-full min-h-screen py-[100px] bg-gradient-to-b from-[var(--bg-dark)] to-[var(--bg-card)]">
            {/* Section Title */}
            <div className="text-center mb-[60px]" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-wide">
                    About <span className="text-[var(--primary)] [text-shadow:0_0_15px_var(--primary-glow)]">Me</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-[var(--primary)] to-transparent mx-auto mt-3 rounded-sm" />
            </div>

            <div className="max-w-[1100px] w-full mx-auto px-[5%] flex flex-col md:flex-row gap-[30px] md:gap-[60px] items-center text-center md:text-left">
                {/* Image */}
                <div
                    className="shrink-0 w-[230px] h-[280px] md:w-[300px] md:h-[380px] rounded-[20px] overflow-hidden shadow-[0_0_30px_var(--primary-glow)] border-2 border-[rgba(211,3,3,0.2)]"
                    data-aos="fade-right" data-aos-duration="1500"
                >
                    <img src={aboutImg} alt="Foto Farid" className="w-full h-full object-cover" />
                </div>

                {/* Text */}
                <div className="flex-1" data-aos="fade-left" data-aos-duration="1500">
                    <h3 className="text-2xl mb-[15px] text-[var(--primary)]">Siapa Saya?</h3>
                    <p className="text-[var(--text-gray)] leading-[1.8] mb-3">
                        Saya <strong>Muhammad Farid Ramadhan</strong>, seorang siswa SMKS WIKRAMA BOGOR yang mengambil jurusan
                        Pengembangan Perangkat Lunak dan Gim (PPLG). Cita-cita saya adalah menjadi seorang{' '}
                        <span className="text-[var(--primary)] font-semibold">Fullstack Developer</span>.
                    </p>
                    <p className="text-[var(--text-gray)] leading-[1.8] mb-3">
                        Saya memiliki passion di bidang web development dan terus belajar teknologi-teknologi baru
                        untuk meningkatkan kemampuan saya di dunia pemrograman.
                    </p>

                    {/* Info Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[15px] mt-5">
                        {infoItems.map((item) => (
                            <div
                                key={item.label}
                                className="flex flex-col items-center md:flex-row md:items-center gap-3 p-3 bg-[rgba(211,3,3,0.05)] rounded-[10px] border border-[rgba(211,3,3,0.1)]"
                            >
                                <div className="w-10 h-10 flex items-center justify-center bg-[rgba(211,3,3,0.1)] rounded-lg shrink-0">
                                    <i className={`${item.icon} text-[var(--primary)] text-[1.2rem]`} />
                                </div>
                                <div className="flex flex-col items-center md:items-start">
                                    <strong className="text-xs text-[var(--text-muted)] uppercase tracking-wider">{item.label}</strong>
                                    <span className="text-sm text-white">{item.value}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
