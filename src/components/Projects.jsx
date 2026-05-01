import fTripImg from '../assets/img/project/f-trip.png';
import fantechImg from '../assets/img/project/fantech-clone.png';
import ghibliImg from '../assets/img/project/studio-ghibli.png';

export default function Projects() {
    const schoolProjects = [
        {
            icon: 'fa-solid fa-flask',
            title: 'PIPAS',
            desc: 'Proyek Ilmu Pengetahuan Alam dan Sosial. Berisi tugas Kalkulator Jejak Karbon dan Artikel.',
            tags: ['Kalkulator', 'Artikel'],
            link: '#',
            delay: 100,
        },
        {
            icon: 'fa-solid fa-book-open',
            title: 'Sejarah',
            desc: 'Tugas mata pelajaran Sejarah. Berisi materi tentang Revolusi Industri 1.0 hingga 4.0.',
            tags: ['Revolusi Industri'],
            link: '#',
            delay: 200,
        },
        {
            icon: 'fa-solid fa-landmark',
            title: 'Bahasa Sunda',
            desc:   'Tugas mata pelajaran Bahasa Sunda. Berisi informasi tentang Kampung Adat Urug dan kebudayaan Sunda.',
            tags: ['Kampung Urug', 'Budaya Sunda'],
            link: '#',
                
            delay: 300,
        },
    ];

    const personalProjects = [
        {
            img: fTripImg,
            title: 'F-Trip',
            subtitle: 'F-Trip',
            desc: 'F-Trip adalah website UI/UX tentang travel yang fokus pada inovasi desain. Kami merupakan tim rintisan yang fokus untuk membuat website yang seru dan berkualitas, berusaha memberikan pengalaman pemesanan yang unik dan menarik untuk user di Indonesia.',
            demoLink: '#',
            detailsLink: '#',
            delay: 100,
        },
        {
            img: fantechImg,
            title: 'Fantech Clone',
            subtitle: 'Fantech Clone',
            desc: 'Fantech Clone adalah proyek web developer yang fokus di replika e-commerce gaming. Kami fokus untuk membuat website responsif yang seru dan berkualitas, berusaha memberikan pengalaman berbelanja fiktif yang unik dan menarik untuk gamer Indonesia.',
            demoLink: '#',
            detailsLink: '#',
            delay: 200,
        },
        {
            img: ghibliImg,
            title: 'Studio Ghibli',
            subtitle: 'Studio Ghibli',
            desc: 'Studio Ghibli adalah website portal informasi yang fokus pada animasi karya Ghibli. Kami fokus untuk membuat katalog interaktif yang seru dan berkualitas, berusaha memberikan pengalaman bernostalgia yang unik dan menarik untuk penggemar di Indonesia.',
            demoLink: '#',
            detailsLink: '#',
            delay: 300,
        },
    ];

    return (
        <section id="projects" className="w-full min-h-screen py-[100px] bg-[var(--bg-dark)]">
            {/* Section Title */}
            <div className="text-center mb-[60px]" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-wide">
                    My <span className="text-[var(--primary)] [text-shadow:0_0_15px_var(--primary-glow)]">Projects</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-[var(--primary)] to-transparent mx-auto mt-3 rounded-sm" />
            </div>

            <div className="max-w-[1200px] w-full mx-auto px-[5%]">

                {/* Tugas Sekolah (Icon Layout) */}
                <h3 className="text-2xl font-bold text-[var(--text-white)] mb-[30px]" data-aos="fade-right" data-aos-duration="1000">Tugas Sekolah</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[25px] mb-[60px]">
                    {schoolProjects.map((project) => (
                        <div
                            key={project.title}
                            className="relative overflow-hidden bg-[var(--bg-card)] border border-[rgba(37,99,235,0.1)] rounded-2xl p-[30px] text-center transition-all duration-300 hover:-translate-y-2 hover:border-[var(--primary)] hover:shadow-[0_10px_30px_rgba(37,99,235,0.15)]"
                            data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={project.delay}
                        >
                            {/* Icon */}
                            <div className="w-[70px] h-[70px] mx-auto mb-5 bg-[rgba(37,99,235,0.1)] rounded-full flex items-center justify-center">
                                <i className={`${project.icon} text-[1.8rem] text-[var(--primary)]`} />
                            </div>

                            <h3 className="text-[1.2rem] mb-2.5 font-semibold text-[var(--text-white)]">{project.title}</h3>
                            <p className="text-[var(--text-gray)] text-[0.85rem] leading-[1.6] mb-5">{project.desc}</p>

                            {/* Tags */}
                            <div className="flex flex-wrap justify-center gap-2 mb-5">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="bg-[rgba(37,99,235,0.1)] text-[var(--primary)] py-1 px-3.5 rounded-full text-xs font-semibold border border-[rgba(37,99,235,0.2)]"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <a
                                href={project.link}
                                className="inline-flex items-center gap-2 text-[var(--primary)] font-semibold text-sm transition-all duration-300 hover:gap-3"
                            >
                                Lihat Project <i className="fa-solid fa-arrow-right transition-all duration-300" />
                            </a>
                        </div>
                    ))}
                </div>

                {/* Personal/Web Projects (Image Layout) */}
                <h3 className="text-2xl font-bold text-[var(--text-white)] mb-[30px]" data-aos="fade-right" data-aos-duration="1000">Web Projects</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
                    {personalProjects.map((project) => (
                        <div
                            key={project.title}
                            className="bg-[var(--bg-card)] border border-[rgba(37,99,235,0.1)] rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:border-[var(--primary)] hover:shadow-[0_10px_30px_rgba(37,99,235,0.15)]"
                            data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={project.delay}
                        >
                            {/* Project Image */}
                            <div className="w-full h-[220px] overflow-hidden border-b border-[rgba(37,99,235,0.1)]">
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-all duration-500 hover:scale-110"
                                />
                            </div>

                            {/* Project Content */}
                            <div className="p-6 flex flex-col flex-1 text-left">
                                <h3 className="text-[1.3rem] mb-1 font-bold text-[var(--text-white)]">{project.title}</h3>
                                <h4 className="text-[0.95rem] text-[var(--primary)] mb-3 font-semibold">{project.subtitle}</h4>

                                <p className="text-[var(--text-gray)] text-[0.85rem] leading-[1.6] mb-8 flex-1">
                                    {project.desc}
                                </p>

                                {/* Buttons */}
                                <div className="flex gap-3 mt-auto">
                                    <a
                                        href={project.demoLink}
                                        className="flex-1 text-center py-2.5 bg-gradient-to-br from-[var(--primary)] to-[#3b82f6] text-[var(--text-white)] rounded-lg text-sm font-semibold transition-all duration-300 shadow-[0_4px_15px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_var(--primary-glow)] hover:scale-[1.03]"
                                    >
                                        Live Demo
                                    </a>
                                    <a
                                        href={project.detailsLink}
                                        className="flex-1 text-center py-2.5 bg-transparent border border-[var(--primary)] text-[var(--primary)] rounded-lg text-sm font-semibold transition-all duration-300 hover:bg-[var(--primary)] hover:text-[var(--text-white)]"
                                    >
                                        Details
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
