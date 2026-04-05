import { useState } from 'react';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(
            `Terima kasih ${formData.name}!\n\nPesan Anda telah diterima.\nEmail: ${formData.email}\nPesan: ${formData.message}\n\n(Ini adalah demo, pesan tidak benar-benar terkirim)`
        );
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const contactDetails = [
        { icon: 'fa-solid fa-envelope', text: 'faridramadhan@gmail.com' },
        { icon: 'fa-solid fa-phone', text: '+62 812-1190-9519' },
        { icon: 'fa-solid fa-location-dot', text: 'Bogor, Jawa Barat, Indonesia' },
    ];

    const socials = [
        { href: 'https://www.linkedin.com/in/muhammad-farid-ramadhan-894a4a329/', icon: 'fa-brands fa-linkedin' },
        { href: 'https://github.com/FaridRama', icon: 'fa-brands fa-github' },
        { href: 'https://www.instagram.com/frdddd._/', icon: 'fa-brands fa-instagram' },
    ];

    const inputClass =
        'w-full py-3.5 px-[18px] bg-white/5 border border-[rgba(211,3,3,0.15)] rounded-[10px] text-white font-[var(--font-main)] text-sm transition-all duration-300 outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:shadow-[0_0_15px_rgba(211,3,3,0.1)]';

    return (
        <section id="contact" className="w-full min-h-screen py-[100px] bg-[var(--bg-card)]">
            {/* Section Title */}
            <div className="text-center mb-[60px]" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-wide">
                    Contact <span className="text-[var(--primary)] [text-shadow:0_0_15px_var(--primary-glow)]">Me</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-[var(--primary)] to-transparent mx-auto mt-3 rounded-sm" />
            </div>

            <div className="max-w-[1100px] w-full mx-auto px-[5%] grid grid-cols-1 lg:grid-cols-2 gap-[30px] lg:gap-[50px] items-start">
                {/* Info */}
                <div data-aos="fade-right" data-aos-duration="1500">
                    <h3 className="text-2xl mb-[15px] text-[var(--primary)]">Mari Terhubung!</h3>
                    <p className="text-[var(--text-gray)] leading-[1.7] mb-[25px]">
                        Jangan ragu untuk menghubungi saya jika ada pertanyaan atau ingin berkolaborasi.
                    </p>

                    <div className="flex flex-col gap-[15px] mb-[25px]">
                        {contactDetails.map((item) => (
                            <div key={item.text} className="flex items-center gap-[15px]">
                                <div className="w-[45px] h-[45px] bg-[rgba(211,3,3,0.1)] rounded-[10px] flex items-center justify-center shrink-0">
                                    <i className={`${item.icon} text-[var(--primary)] text-[1.1rem]`} />
                                </div>
                                <span className="text-[var(--text-gray)] text-sm">{item.text}</span>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-3">
                        {socials.map((s) => (
                            <a
                                key={s.icon}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-[rgba(211,3,3,0.1)] border border-[rgba(211,3,3,0.2)] rounded-full flex items-center justify-center text-[var(--primary)] text-[1.1rem] transition-all duration-300 hover:bg-[var(--primary)] hover:text-white hover:scale-110"
                            >
                                <i className={s.icon} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-[15px]" data-aos="fade-left" data-aos-duration="1500">
                    <div>
                        <input
                            type="text" name="name" placeholder="Nama Lengkap" required
                            value={formData.name} onChange={handleChange}
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <input
                            type="email" name="email" placeholder="Email" required
                            value={formData.email} onChange={handleChange}
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <input
                            type="text" name="subject" placeholder="Subjek"
                            value={formData.subject} onChange={handleChange}
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <textarea
                            name="message" rows="5" placeholder="Pesan Anda..." required
                            value={formData.message} onChange={handleChange}
                            className={`${inputClass} resize-y min-h-[120px]`}
                        />
                    </div>
                    <button
                        type="submit"
                        className="py-3.5 px-9 bg-gradient-to-br from-[var(--primary)] to-[#ff2020] text-white border-none rounded-[10px] text-base font-semibold cursor-pointer transition-all duration-300 shadow-[0_4px_20px_var(--primary-glow)] flex items-center justify-center gap-2 hover:scale-[1.03] hover:shadow-[0_6px_30px_var(--primary-glow)]"
                    >
                        <i className="fa-solid fa-paper-plane" /> Kirim Pesan
                    </button>
                </form>
            </div>
        </section>
    );
}
