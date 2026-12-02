// =====================================================
//  Shared API helper — the ONLY place that talks to the backend
//  Base URL + token storage + fetch wrapper
// =====================================================

// If the page is served by the backend itself (http://localhost:3000/...)
// use the same origin; otherwise the dev server runs on port 3000.
// 127.0.0.1 instead of localhost: some browsers resolve localhost to IPv6 (::1)
// and the fetch fails instantly with "Unable to connect" even though the server is up.
const API_BASE = location.origin.startsWith("http") && !location.origin.includes(":5500")
  ? `${location.origin}`
  : "http://127.0.0.1:3000";

const TOKEN_KEY = "token";

const Auth = {
  get token() {
    // Sign.js may store the JWT in either storage — check both.
    return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
  },
  set token(value) {
    if (value) localStorage.setItem(TOKEN_KEY, value);
    else {
      localStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
    }
  },
  get user() {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  },
  set user(value) {
    if (value) localStorage.setItem("user", JSON.stringify(value));
    else localStorage.removeItem("user");
  },
  logout() {
    this.token = null;
    this.user = null;
    localStorage.removeItem("currentUser");
    localStorage.removeItem("rememberedUser");
    sessionStorage.removeItem("sessionActive");
    location.href = "Sign.html";
  },
};

// Small wrapper around fetch that:
//  - prefixes the API base url
//  - adds the Authorization header automatically
//  - parses JSON responses
//  - redirects to the sign-in page when a token expires (401)
async function api(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = Auth.token;
    if (!token) {
      location.replace("Sign.html");
      throw new Error("Not authenticated");
    }
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data = {};
  try {
    data = await res.json();
  } catch { }

  if (res.status === 401 && auth) {
    Auth.logout();
    throw new Error(data.message || "Session expired");
  }

  if (!res.ok) {
    const error = new Error(data.message || `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }

  return data;
}
