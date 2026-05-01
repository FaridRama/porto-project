import { useState, useRef, useEffect } from 'react';
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [commentData, setCommentData] = useState({ name: '', message: '', profilePicUrl: null });
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState(null); // null | "ok" | "err"
  
  // Initialize with localStorage if available
  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem('portfolio_comments');
    if (saved) return JSON.parse(saved);
    return [];
  });
  const fileInputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('portfolio_comments', JSON.stringify(comments));
  }, [comments]);

  const handleSubmitContact = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setSendStatus(null);

    try {
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

      if (!publicKey || !serviceId || !templateId) {
        throw new Error("Missing EmailJS env vars: VITE_EMAILJS_PUBLIC_KEY / SERVICE_ID / TEMPLATE_ID");
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        { publicKey }
      );

      setSendStatus("ok");
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setSendStatus("err");
    } finally {
      setIsSending(false);
    }
  };

  const handlePostComment = (e) => {
    e.preventDefault();
    if(!commentData.name || !commentData.message) return;
    const newComment = {
      id: Date.now(),
      name: commentData.name,
      isPinned: false,
      isAdmin: false,
      time: 'Just now',
      msg: commentData.message,
      profilePic: commentData.profilePicUrl
    };
    setComments([...comments, newComment]);
    setCommentData({ name: '', message: '', profilePicUrl: null });
    if(fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size cannot exceed 5MB");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        setCommentData({ ...commentData, profilePicUrl: String(reader.result) });
      };
      reader.readAsDataURL(file);
    }
  };

  const sortedComments = [...comments].sort((a, b) => {
    const ap = a.isPinned ? 1 : 0;
    const bp = b.isPinned ? 1 : 0;
    if (ap !== bp) return bp - ap; // pinned first
    return (b.id || 0) - (a.id || 0); // newest first (best-effort)
  });

  const socials = [
    { name: 'LinkedIn', label: 'Let\'s Connect\non LinkedIn', icon: 'fa-linkedin', color: '#0A66C2', href: 'https://linkedin.com/' },
    { name: 'Instagram', label: '@frdddd._', icon: 'fa-instagram', color: '#E1306C', href: 'https://instagram.com/frdddd._/' },
    { name: 'Youtube', label: '@faridramadhan', icon: 'fa-youtube', color: '#FF0000', href: 'https://youtube.com/' },
    { name: 'Github', label: '@FaridRama', icon: 'fa-github', color: '#ffffff', href: 'https://github.com/FaridRama' },
    { name: 'Tiktok', label: '@fariiidd_11', icon: 'fa-tiktok', color: '#000000', href: 'https://tiktok.com/@fariiidd_11' },
  ];

  return (
    <section id="contact" className="w-full py-[120px] bg-[var(--bg-section)]">
      <div className="max-w-[1200px] w-full mx-auto px-6">
        
        {/* Header Text (Centered as requested) */}
        <div className="flex flex-col items-center justify-center text-center mb-16" data-aos="fade-down" data-aos-duration="1000">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--primary)] mb-4">Hubungi Saya</h2>
          <p className="text-[var(--text-gray)] text-lg">Punya pertanyaan? Kirimi saya pesan, dan saya akan segera membalasnya.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start relative">
          
          {/* Left Column */}
          <div className="flex flex-col gap-10">
            {/* Contact Form */}
            <div className="bg-[var(--bg-card)] border border-[var(--bg-navbar-border)] rounded-3xl p-8 shadow-2xl">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-bold text-[var(--primary)]">Hubungi</h3>
                <i className="fa-solid fa-share-nodes text-xl text-[var(--text-muted)]" />
              </div>
              <p className="text-[var(--text-gray)] mb-8">Ada yang ingin didiskusikan? Kirim saya pesan dan mari kita bicara.</p>
              
              <form onSubmit={handleSubmitContact} className="flex flex-col gap-5">
                <div className="relative">
                  <i className="fa-regular fa-user absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input type="text" placeholder="Nama Anda" required value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})}
                    className="w-full bg-[var(--bg-dark)] border border-[var(--bg-navbar-border)] rounded-xl pl-12 pr-4 py-4 text-[var(--text-white)] focus:outline-none focus:border-[var(--primary)]" />
                </div>
                <div className="relative">
                  <i className="fa-regular fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input type="email" placeholder="Email Anda" required value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})}
                    className="w-full bg-[var(--bg-dark)] border border-[var(--bg-navbar-border)] rounded-xl pl-12 pr-4 py-4 text-[var(--text-white)] focus:outline-none focus:border-[var(--primary)]" />
                </div>
                <div className="relative">
                  <i className="fa-regular fa-message absolute left-4 top-5 text-[var(--text-muted)]" />
                  <textarea rows="4" placeholder="Pesan Anda" required value={formData.message} onChange={e=>setFormData({...formData, message: e.target.value})}
                    className="w-full bg-[var(--bg-dark)] border border-[var(--bg-navbar-border)] rounded-xl pl-12 pr-4 py-4 text-[var(--text-white)] focus:outline-none focus:border-[var(--primary)] resize-none" />
                </div>
                
                {/* Button Red Normal */}
                <button
                  type="submit"
                  disabled={isSending}
                  className={`w-full bg-[var(--primary)] text-[var(--text-white)] font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[rgba(37,99,235,0.3)] ${
                    isSending ? "opacity-70 cursor-not-allowed" : "hover:bg-[#3b82f6]"
                  }`}
                >
                  <i className={`fa-regular ${isSending ? "fa-hourglass-half" : "fa-paper-plane"}`} />{" "}
                  {isSending ? "Mengirim..." : "Kirim Pesan"}
                </button>

                {sendStatus === "ok" && (
                  <div className="text-sm text-green-300 bg-green-500/10 border border-green-500/20 p-3 rounded-xl">
                    Pesan berhasil dikirim. Terima kasih!
                  </div>
                )}
                {sendStatus === "err" && (
                  <div className="text-sm text-red-300 bg-red-500/10 border border-red-500/20 p-3 rounded-xl">
                    Gagal mengirim pesan. Cek konfigurasi EmailJS di `.env` lalu coba lagi.
                  </div>
                )}
              </form>
            </div>

            {/* Connect With Me */}
            <div className="bg-[var(--bg-card)] border border-[var(--bg-navbar-border)] rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-6 h-1 bg-[var(--primary)] rounded-full" />
                <h3 className="text-xl font-bold text-[var(--text-white)]">Connect With Me</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <a href={socials[0].href} target="_blank" rel="noopener noreferrer" className="col-span-2 bg-[var(--bg-dark)] border border-[var(--bg-navbar-border)] rounded-2xl p-4 flex items-center gap-4 hover:border-[var(--primary)] transition-all">
                  <div className="w-12 h-12 rounded-xl bg-[var(--bg-dark)] flex items-center justify-center"><i className={`fa-brands ${socials[0].icon} text-2xl`} style={{ color: socials[0].color }} /></div>
                  <div className="flex flex-col whitespace-pre-line text-sm text-[var(--text-gray)]"><strong className="text-[var(--text-white)]">Let's Connect</strong>on LinkedIn</div>
                </a>
                
                {/* Socials */}
                {socials.slice(1).map(soc => (
                  <a key={soc.name} href={soc.href} target="_blank" rel="noopener noreferrer" className="bg-[var(--bg-dark)] border border-[var(--bg-navbar-border)] rounded-2xl p-4 flex items-center gap-3 hover:border-[var(--primary)] transition-all">
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-dark)] flex items-center justify-center"><i className={`fa-brands ${soc.icon} text-xl`} style={{ color: soc.color==='#000000'?'#fff':soc.color }} /></div>
                    <div className="flex flex-col text-xs text-[var(--text-gray)]"><strong className="text-[var(--text-white)] text-sm">{soc.name}</strong>{soc.label}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Comments / Live Chat) */}
          <div className="bg-[var(--bg-card)] border border-[var(--bg-navbar-border)] rounded-3xl p-8 shadow-2xl h-full flex flex-col">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-[var(--bg-dark)] flex items-center justify-center">
                 <i className="fa-regular fa-comments text-xl text-[var(--primary)]" />
              </div>
              {/* Comments matches accurate length! */}
              <h3 className="text-xl font-bold text-[var(--text-white)]">Comments <span className="text-[var(--text-muted)]">({comments.length})</span></h3>
            </div>
            
            <form onSubmit={handlePostComment} className="flex flex-col gap-5 mb-8 border-b border-[var(--bg-navbar-border)] pb-8">
              <div className="relative">
                <label className="text-xs text-[var(--text-white)] font-medium block mb-2 px-1">Name <span className="text-[var(--primary)]">*</span></label>
                <input type="text" placeholder="Enter your name" required value={commentData.name} onChange={e=>setCommentData({...commentData, name: e.target.value})}
                  className="w-full bg-[var(--bg-dark)] border border-[var(--bg-navbar-border)] rounded-xl px-4 py-3 text-[var(--text-white)] text-sm focus:outline-none focus:border-[var(--primary)]" />
              </div>
              <div className="relative">
                <label className="text-xs text-[var(--text-white)] font-medium block mb-2 px-1">Message <span className="text-[var(--primary)]">*</span></label>
                <textarea rows="3" placeholder="Write your message here..." required value={commentData.message} onChange={e=>setCommentData({...commentData, message: e.target.value})}
                  className="w-full bg-[var(--bg-dark)] border border-[var(--bg-navbar-border)] rounded-xl px-4 py-3 text-[var(--text-white)] text-sm focus:outline-none focus:border-[var(--primary)] resize-none" />
              </div>
              <div>
                <label className="text-xs text-[var(--text-white)] font-medium block mb-2 px-1">Profile Photo <span className="text-[var(--text-muted)]">(optional)</span></label>
                <div className="w-full border-2 border-dashed border-[var(--bg-navbar-border)] rounded-xl px-4 py-6 text-center bg-[var(--bg-dark)] relative overflow-hidden group hover:border-[var(--primary)] transition-colors cursor-pointer">
                  <input type="file" accept="image/*" onChange={handleImageUpload} ref={fileInputRef} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                  {commentData.profilePicUrl ? (
                    <img src={commentData.profilePicUrl} alt="Preview" className="h-14 w-14 object-cover rounded-full mx-auto mb-2 border border-[var(--primary)]" />
                  ) : (
                    <div className="text-[var(--text-gray)] mb-2 group-hover:text-[var(--text-white)] transition-colors"><i className="fa-regular fa-image text-lg mb-2 block" /> Choose Profile Photo</div>
                  )}
                  <div className="text-xs text-[var(--text-muted)]">{commentData.profilePicUrl ? 'Click to change photo' : 'Max file size: 5MB'}</div>
                </div>
              </div>
              {/* Button Red Normal */}
              <button type="submit" className="w-full bg-[var(--primary)] text-[var(--text-white)] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-[#3b82f6] transition-colors shadow-lg shadow-[rgba(37,99,235,0.3)]">
                <i className="fa-regular fa-paper-plane" /> Post Comment
              </button>
            </form>

            {/* Comments Feed (Scrollable) */}
            <div className="flex flex-col gap-4 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
              {comments.length === 0 ? (
                <div className="text-center py-8 text-[var(--text-muted)] italic">Belum ada komentar. Jadilah yang pertama!</div>
              ) : sortedComments.map((c) => (
                <div key={c.id} className={`p-5 rounded-2xl ${c.isPinned ? 'bg-[rgba(37,99,235,0.1)] border border-[rgba(37,99,235,0.2)]' : 'bg-[var(--bg-dark)]'}`}>
                  {c.isPinned && <div className="text-xs text-[var(--primary)] font-bold mb-3 flex items-center gap-2"><i className="fa-solid fa-thumbtack" /> PINNED COMMENT</div>}
                  <div className="flex gap-4">
                    {/* Render Uploaded Photo or Initials */}
                    {c.profilePic ? (
                      <img src={c.profilePic} alt={c.name} className="w-10 h-10 rounded-full object-cover shrink-0 border border-[var(--bg-navbar-border)]" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[var(--text-muted)] flex items-center justify-center text-[var(--bg-dark)] font-bold shrink-0">
                        {c.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <div className="flex items-center gap-2 text-sm text-[var(--text-gray)] flex-wrap">
                          <strong className="text-[var(--text-white)] truncate max-w-[120px]">{c.name}</strong> 
                          {c.isAdmin && (
                            <span className="text-[10px] bg-[var(--primary)] text-[var(--text-white)] px-2 py-0.5 rounded-full flex items-center gap-1">
                              <i className="fa-solid fa-shield-halved" />
                              Admin
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-[var(--text-muted)] whitespace-nowrap ml-2">{c.time}</span>
                      </div>
                      <p className="text-sm text-[var(--text-gray)] relative break-words leading-relaxed">{c.msg}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
