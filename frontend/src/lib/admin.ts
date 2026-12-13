const API = process.env.NEXT_PUBLIC_API_URL ?? "https://newsnow-covi.onrender.com";

export type Role = "ADMIN" | "EDITOR" | "AUTHOR" | "READER";
export type Status = "DRAFT" | "REVIEW" | "SCHEDULED" | "PUBLISHED";

export type AuthUser = { token: string; name: string; email: string; role: Role };

export type AdminArticle = {
    id: number;
    title: string;
    slug: string;
    summary: string | null;
    body: string;
    coverImageUrl: string | null;
    authorName: string | null;
    category: string;
    categorySlug: string;
    breaking: boolean;
    featured: boolean;
    stateCode: string | null;
    status: Status;
    scheduledAt: string | null;
    publishedAt: string | null;
    updatedAt: string | null;
    createdBy: string | null;
};

const KEY = "newsnow_auth";

export function getAuth(): AuthUser | null {
    try {
        const raw = localStorage.getItem(KEY);
        return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
        return null;
    }
}
export function setAuth(u: AuthUser) {
    try { localStorage.setItem(KEY, JSON.stringify(u)); } catch { /* ignore */ }
}
export function clearAuth() {
    try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
export const canPublish = (role?: Role) => role === "ADMIN" || role === "EDITOR";

export async function login(email: string, password: string): Promise<AuthUser> {
    const res = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error(res.status === 401 ? "Invalid email or password" : "Login failed");
    return res.json();
}

export async function adminFetch<T = unknown>(
    path: string,
    init: { method?: string; body?: string } = {}
): Promise<T> {
    const auth = getAuth();
    let res: Response;
    try {
        res = await fetch(`${API}${path}`, {
            ...init,
            cache: "no-store",
            signal: AbortSignal.timeout(15000),
            headers: {
                "Content-Type": "application/json",
                ...(auth ? { Authorization: `Bearer ${auth.token}` } : {}),
            },
        });
    } catch {
        throw new Error("Couldn't reach the server. Is the backend running?");
    }

    if (res.status === 401) {
        clearAuth();
        window.location.href = "/admin/login";
        throw new Error("Session expired. Please log in again.");
    }
    if (!res.ok) {
        let msg = `Request failed (${res.status})`;
        try {
            const data = await res.json();
            if (data?.message) msg = data.message;
        } catch { /* no JSON body */ }
        throw new Error(msg);
    }
    if (res.status === 204) return null as T;
    const text = await res.text();
    return (text ? JSON.parse(text) : null) as T;
}
export async function uploadImage(file: File): Promise<string> {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowed.includes(file.type)) throw new Error("Use a JPG, PNG, WebP or GIF image.");
    if (file.size > 5 * 1024 * 1024) throw new Error("Image must be 5 MB or smaller.");

    const auth = getAuth();
    const form = new FormData();
    form.append("file", file);

    let res: Response;
    try {
        res = await fetch(`${API}/api/admin/media/upload`, {
            method: "POST",
            headers: auth ? { Authorization: `Bearer ${auth.token}` } : {},
            body: form, // no Content-Type header: the browser sets it for file uploads
            signal: AbortSignal.timeout(60000),
        });
    } catch {
        throw new Error("Upload failed. Is the backend running?");
    }

    if (res.status === 401) {
        clearAuth();
        window.location.href = "/admin/login";
        throw new Error("Session expired. Please log in again.");
    }
    if (!res.ok) {
        let msg = `Upload failed (${res.status})`;
        try {
            const data = await res.json();
            if (data?.message) msg = data.message;
        } catch { /* no JSON body */ }
        throw new Error(msg);
    }
    const data = await res.json();
    return data.url as string;
}
export async function register(name: string, email: string, password: string): Promise<AuthUser> {
    const res = await fetch(`${API}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
    });
    if (!res.ok) {
        let msg = "Could not create the account.";
        if (res.status === 409) msg = "That email is already registered. Try signing in.";
        else if (res.status === 400) msg = "Enter your name, a valid email, and a password of at least 8 characters.";
        throw new Error(msg);
    }
    return res.json();
}
const READER_KEY = "newsnow_reader";

export function getReaderAuth(): AuthUser | null {
    try {
        const raw = localStorage.getItem(READER_KEY);
        return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
        return null;
    }
}
export function setReaderAuth(u: AuthUser) {
    try { localStorage.setItem(READER_KEY, JSON.stringify(u)); } catch { /* ignore */ }
}
export function clearReaderAuth() {
    try { localStorage.removeItem(READER_KEY); } catch { /* ignore */ }
}