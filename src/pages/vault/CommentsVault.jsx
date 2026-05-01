import { useEffect, useMemo, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { isVaultAuthed, vaultLogin, vaultLogout, VAULT_ADMIN_USERNAME } from "../../utils/commentVaultAuth";
import { loadComments, saveComments } from "../../utils/commentStorage";

export default function CommentsVault() {
  const navigate = useNavigate();
  const { isDark, setIsDark } = useOutletContext() || {};

  const [authed, setAuthed] = useState(() => isVaultAuthed());
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const [comments, setComments] = useState(() => loadComments());
  const [adminMessage, setAdminMessage] = useState("");
  const [adminPinned, setAdminPinned] = useState(true);

  useEffect(() => {
    saveComments(comments);
  }, [comments]);

  const sortedComments = useMemo(() => {
    return [...comments].sort((a, b) => {
      const ap = a.isPinned ? 1 : 0;
      const bp = b.isPinned ? 1 : 0;
      if (ap !== bp) return bp - ap;
      return (b.id || 0) - (a.id || 0);
    });
  }, [comments]);

  const onLogin = async (e) => {
    e.preventDefault();
    setError("");
    const ok = await vaultLogin(form.username.trim(), form.password);
    if (!ok) {
      setError("Username / password salah.");
      return;
    }
    setAuthed(true);
    setForm({ username: "", password: "" });
  };

  const onLogout = () => {
    vaultLogout();
    setAuthed(false);
  };

  const togglePin = (id) => {
    setComments((prev) => prev.map((c) => (c.id === id ? { ...c, isPinned: !c.isPinned } : c)));
  };

  const deleteComment = (id) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
  };

  const clearAll = () => {
    if (!confirm("Hapus semua komentar?")) return;
    setComments([]);
  };

  const postAdminMessage = (e) => {
    e.preventDefault();
    const msg = adminMessage.trim();
    if (!msg) return;
    const now = new Date();
    const time = now.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
    const newComment = {
      id: Date.now(),
      name: "Farid",
      isPinned: !!adminPinned,
      isAdmin: true,
      time,
      msg,
      profilePic: null,
    };
    setComments((prev) => [...prev, newComment]);
    setAdminMessage("");
  };

  return (
    <section className="w-full min-h-screen bg-[var(--bg-section)] py-[110px] text-[var(--text-white)]">
      <div className="max-w-[1100px] w-full mx-auto px-6">
        <div className="flex items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-black">Vault: Comments</h1>
            <p className="text-[var(--text-gray)] mt-2">
              Halaman rahasia untuk pin / hapus komentar (tanpa backend).
            </p>
          </div>

          <div className="flex items-center gap-3">
            {setIsDark && (
              <button
                className="theme-toggle shadow-md bg-[var(--bg-card)]"
                onClick={() => setIsDark(!isDark)}
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDark ? <i className="fa-solid fa-sun text-sm" /> : <i className="fa-solid fa-moon text-sm" />}
              </button>
            )}

            <button
              onClick={() => navigate("/")}
              className="px-4 py-2 rounded-xl border border-[var(--bg-navbar-border)] text-[var(--text-gray)] hover:text-[var(--text-white)] hover:border-white/30 transition-all"
            >
              <i className="fa-solid fa-house mr-2" />
              Home
            </button>
          </div>
        </div>

        {!authed ? (
          <div className="max-w-[520px] bg-[var(--bg-card)] border border-[var(--bg-navbar-border)] rounded-3xl p-8 shadow-2xl">
            <h2 className="text-xl font-extrabold mb-2">Login</h2>
            
           <br />

            <form onSubmit={onLogin} className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-[var(--text-white)] font-medium block mb-2 px-1">Username</label>
                <input
                  value={form.username}
                  onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))}
                  className="w-full bg-[var(--bg-dark)] border border-[var(--bg-navbar-border)] rounded-xl px-4 py-3 text-[var(--text-white)] text-sm focus:outline-none focus:border-[var(--primary)]"
                  placeholder="username"
                  autoComplete="username"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--text-white)] font-medium block mb-2 px-1">Password</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                  className="w-full bg-[var(--bg-dark)] border border-[var(--bg-navbar-border)] rounded-xl px-4 py-3 text-[var(--text-white)] text-sm focus:outline-none focus:border-[var(--primary)]"
                  placeholder="password"
                  autoComplete="current-password"
                />
              </div>

              {error && <div className="text-sm text-red-300 bg-red-500/10 border border-red-500/20 p-3 rounded-xl">{error}</div>}

              <button
                type="submit"
                className="w-full bg-[var(--primary)] text-[var(--text-white)] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-[#3b82f6] transition-colors shadow-lg shadow-[rgba(37,99,235,0.3)]"
              >
                <i className="fa-solid fa-lock" /> Login
              </button>

              <div className="text-xs text-[var(--text-muted)] leading-relaxed mt-2">
                Ganti username/password di file <span className="text-[var(--text-white)]">`src/utils/commentVaultAuth.js`</span>.
              </div>
            </form>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="text-sm text-[var(--text-gray)]">
                Total komentar: <span className="text-[var(--text-white)] font-bold">{comments.length}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={clearAll}
                  className="px-3 py-2 rounded-xl text-xs font-bold border border-red-500/30 text-red-300 hover:bg-red-500/10 hover:border-red-400/60 transition-all"
                >
                  <i className="fa-solid fa-broom mr-2" />
                  Clear all
                </button>
                <button
                  onClick={onLogout}
                  className="px-3 py-2 rounded-xl text-xs font-bold border border-[var(--bg-navbar-border)] text-[var(--text-gray)] hover:border-white/30 hover:text-[var(--text-white)] transition-all"
                >
                  <i className="fa-solid fa-right-from-bracket mr-2" />
                  Logout
                </button>
              </div>
            </div>

            {/* Admin message */}
            <div className="bg-[var(--bg-card)] border border-[var(--bg-navbar-border)] rounded-3xl p-6 mb-8">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="text-base font-extrabold flex items-center gap-2">
                  <i className="fa-solid fa-shield-halved text-[var(--primary)]" />
                  Post as Admin
                </h3>
                <label className="text-xs text-[var(--text-gray)] flex items-center gap-2 select-none">
                  <input
                    type="checkbox"
                    checked={adminPinned}
                    onChange={(e) => setAdminPinned(e.target.checked)}
                  />
                  Pin
                </label>
              </div>

              <form onSubmit={postAdminMessage} className="flex flex-col gap-4">
                <textarea
                  rows={3}
                  value={adminMessage}
                  onChange={(e) => setAdminMessage(e.target.value)}
                  placeholder="Tulis pesan admin..."
                  className="w-full bg-[var(--bg-dark)] border border-[var(--bg-navbar-border)] rounded-2xl px-4 py-3 text-[var(--text-white)] text-sm focus:outline-none focus:border-[var(--primary)] resize-none"
                />
                <button
                  type="submit"
                  className="self-start px-4 py-2 rounded-xl bg-[var(--primary)] text-[var(--text-white)] font-bold text-sm hover:bg-[#3b82f6] transition-colors"
                >
                  <i className="fa-regular fa-paper-plane mr-2" />
                  Post Admin Comment
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {sortedComments.length === 0 ? (
                <div className="text-center py-12 text-[var(--text-muted)] italic bg-[var(--bg-card)] border border-[var(--bg-navbar-border)] rounded-3xl">
                  Belum ada komentar.
                </div>
              ) : (
                sortedComments.map((c) => (
                  <div
                    key={c.id}
                    className={`p-6 rounded-3xl border ${
                      c.isPinned
                        ? "bg-[rgba(37,99,235,0.08)] border-[rgba(37,99,235,0.25)]"
                        : "bg-[var(--bg-card)] border-[var(--bg-navbar-border)]"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {c.profilePic ? (
                        <img src={c.profilePic} alt={c.name} className="w-12 h-12 rounded-full object-cover shrink-0 border border-[var(--bg-navbar-border)]" />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[var(--text-muted)] flex items-center justify-center text-[var(--bg-dark)] font-bold shrink-0">
                          {String(c.name || "?").charAt(0).toUpperCase()}
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <strong className="text-[var(--text-white)] truncate max-w-[260px]">{c.name}</strong>
                              {c.isAdmin && (
                                <span className="text-[10px] bg-[var(--primary)] text-[var(--text-white)] px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                                  <i className="fa-solid fa-shield-halved" />
                                  Admin
                                </span>
                              )}
                              {c.isPinned && <span className="text-[10px] bg-[var(--primary)]/20 text-[var(--primary)] px-2 py-0.5 rounded-full font-bold">Pinned</span>}
                            </div>
                            <div className="text-xs text-[var(--text-muted)] mt-1">{c.time || ""}</div>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <button
                              onClick={() => togglePin(c.id)}
                              className="px-3 py-2 rounded-xl text-xs font-bold border border-[var(--bg-navbar-border)] text-[var(--text-gray)] hover:border-[var(--primary)] hover:text-[var(--text-white)] transition-all"
                            >
                              <i className="fa-solid fa-thumbtack mr-2" />
                              {c.isPinned ? "Unpin" : "Pin"}
                            </button>
                            <button
                              onClick={() => deleteComment(c.id)}
                              className="px-3 py-2 rounded-xl text-xs font-bold border border-red-500/30 text-red-300 hover:bg-red-500/10 hover:border-red-400/60 transition-all"
                            >
                              <i className="fa-solid fa-trash mr-2" />
                              Delete
                            </button>
                          </div>
                        </div>

                        <p className="text-sm text-[var(--text-gray)] leading-relaxed mt-4 break-words">{c.msg}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

