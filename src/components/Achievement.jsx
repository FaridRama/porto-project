import { useState } from 'react';
import k3Img from '../assets/img/certificate/k3.png';
import dicodingWebImg from '../assets/img/certificate/pemograman-web-dicoding.png';
import devFundImg from '../assets/img/certificate/development-fundamentals.png';
import computerScienceImg from '../assets/img/certificate/computer-science.jpg';
import dasarAiImg from '../assets/img/certificate/dasar-ai-dicoding.png';
import financialImg from '../assets/img/certificate/financial-literacy-dicoding.png';
import geminiImg from '../assets/img/certificate/gemini-certified-student.png';
import javaImg from '../assets/img/certificate/java-dicoding.png';
import jsImg from '../assets/img/certificate/javascript-dicoding.png';
import microSkillImg from '../assets/img/certificate/micro-skill.png';

export default function Achievement() {
    const [showAll, setShowAll] = useState(false);
    const [selectedImg, setSelectedImg] = useState(null);

    const achievements = [
        { img: dicodingWebImg, title: 'Sertifikat Dicoding', desc: 'Belajar Dasar Pemrograman Web', delay: 200 },
        { img: jsImg, title: 'Sertifikat Dicoding', desc: 'Belajar Dasar Pemrograman JavaScript', delay: 300 },
        { img: javaImg, title: 'Sertifikat Dicoding', desc: 'Memulai Pemrograman dengan Java', delay: 200 },
        { img: dasarAiImg, title: 'Sertifikat Dicoding', desc: 'Belajar Dasar AI', delay: 200 },
        { img: microSkillImg, title: 'Micro Skill', desc: 'Micro Skill Certificate', delay: 100 },
        { img: financialImg, title: 'Sertifikat Dicoding', desc: 'Pengenalan Financial Literacy', delay: 300 },
        { img: devFundImg, title: 'Sertifikat IBM', desc: 'Web Development Fundamentals', delay: 300 },
        { img: computerScienceImg, title: 'Sertifikat CS50', desc: 'Introduction to Computer Science', delay: 100 },
        { img: geminiImg, title: 'Gemini Academy', desc: 'Gemini Certified Student', delay: 100 },
        { img: k3Img, title: 'Sertifikat K3', desc: 'Keselamatan dan Kesehatan Kerja', delay: 100 },
    ];

    const visibleAchievements = showAll ? achievements : achievements.slice(0, 6);

    return (
        <section id="achievement" className="w-full min-h-screen py-[100px] bg-gradient-to-b from-[var(--bg-dark)] to-[var(--bg-card)]">
            {/* Section Title */}
            <div className="text-center mb-[60px]" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-wide">
                    My <span className="text-[var(--primary)] [text-shadow:0_0_15px_var(--primary-glow)]">Achievement</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-[var(--primary)] to-transparent mx-auto mt-3 rounded-sm" />
            </div>

            {/* Certificate Grid */}
            <div className="max-w-[1200px] w-full mx-auto px-[5%] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[25px]">
                {visibleAchievements.map((item) => (
                    <div
                        key={item.title + item.desc}
                        className="bg-[var(--bg-card)] border border-[rgba(37,99,235,0.1)] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2.5 hover:border-[var(--primary)] hover:shadow-[0_10px_30px_rgba(37,99,235,0.15)]"
                        data-aos="flip-left" data-aos-duration="1000" data-aos-delay={item.delay}
                    >
                        <img
                            src={item.img}
                            alt={item.title}
                            className="w-full h-[200px] object-cover cursor-pointer transition-all duration-300 hover:opacity-80"
                            onClick={() => setSelectedImg({ img: item.img, title: item.title, desc: item.desc })}
                        />
                        <div className="p-5 text-center">
                            <h3 className="text-[1.1rem] mb-1.5 font-semibold">{item.title}</h3>
                            <p className="text-sm text-[var(--text-muted)]">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Show More / Show Less Button */}
            {achievements.length > 6 && (
                <div className="text-center mt-10">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="py-3 px-8 bg-gradient-to-br from-[var(--primary)] to-[#3b82f6] text-[var(--text-white)] border-none text-sm font-semibold rounded-lg cursor-pointer transition-all duration-300 shadow-[0_4px_20px_var(--primary-glow)] hover:scale-105 hover:shadow-[0_6px_30px_var(--primary-glow)] inline-flex items-center gap-2"
                    >
                        {showAll ? (
                            <>
                                <i className="fa-solid fa-chevron-up" /> Tampilkan Lebih Sedikit
                            </>
                        ) : (
                            <>
                                <i className="fa-solid fa-chevron-down" /> Lihat Selengkapnya ({achievements.length - 6} lagi)
                            </>
                        )}
                    </button>
                </div>
            )}

            {/* Image Detail Modal */}
            {selectedImg && (
                <div
                    className="fixed inset-0 z-[2000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
                    onClick={() => setSelectedImg(null)}
                >
                    <div
                        className="relative max-w-[900px] w-full bg-[var(--bg-card)] rounded-2xl overflow-hidden border border-[rgba(37,99,235,0.2)] shadow-[0_0_60px_rgba(37,99,235,0.3)]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedImg(null)}
                            className="absolute top-4 right-4 w-10 h-10 bg-black/60 rounded-full flex items-center justify-center text-[var(--text-white)] text-xl cursor-pointer transition-all duration-300 hover:bg-[var(--primary)] hover:scale-110 z-10 border-none"
                        >
                            <i className="fa-solid fa-xmark" />
                        </button>

                        {/* Full Image */}
                        <img
                            src={selectedImg.img}
                            alt={selectedImg.title}
                            className="w-full max-h-[70vh] object-contain bg-white"
                        />

                        {/* Image Info */}
                        <div className="p-6 text-center">
                            <h3 className="text-xl font-bold mb-1">{selectedImg.title}</h3>
                            <p className="text-[var(--text-muted)]">{selectedImg.desc}</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
