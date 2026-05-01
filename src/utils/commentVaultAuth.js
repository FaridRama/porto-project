const AUTH_KEY = "comment_admin_auth_v1";

// Ganti ini sesuai kebutuhan kamu (ini hanya "privacy gate", bukan security beneran).
export const VAULT_ADMIN_USERNAME = "admin";
// password: "farid110908"
const VAULT_ADMIN_PASSWORD_SHA256 =
  "e40a561b4225057a3e30804ea179d923afc0fa58a9a6a685b20c74c75a9173a2";

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hashBuffer)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function isVaultAuthed() {
  return localStorage.getItem(AUTH_KEY) === "1";
}

export function vaultLogout() {
  localStorage.removeItem(AUTH_KEY);
}

export async function vaultLogin(username, password) {
  const pwdHash = await sha256(password);
  const ok = username === VAULT_ADMIN_USERNAME && pwdHash === VAULT_ADMIN_PASSWORD_SHA256;
  localStorage.setItem(AUTH_KEY, ok ? "1" : "0");
  if (!ok) localStorage.removeItem(AUTH_KEY);
  return ok;
}

