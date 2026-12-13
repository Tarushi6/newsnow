const KEY = "newsnow_saved";

export type Saved = { path: string; title: string; savedAt: number };

function read(): Saved[] {
    try {
        const raw = localStorage.getItem(KEY);
        const list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list : [];
    } catch {
        return [];
    }
}

function write(list: Saved[]) {
    try {
        localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
        /* storage full or blocked */
    }
}

export function getSaved(): Saved[] {
    return read().sort((a, b) => b.savedAt - a.savedAt);
}

export function isSaved(path: string): boolean {
    return read().some((s) => s.path === path);
}

/** Saves or removes a story. Returns true if it is saved afterwards. */
export function toggleSaved(path: string, title: string): boolean {
    const list = read();
    if (list.some((s) => s.path === path)) {
        write(list.filter((s) => s.path !== path));
        return false;
    }
    write([{ path, title, savedAt: Date.now() }, ...list].slice(0, 200));
    return true;
}

export function removeSaved(path: string) {
    write(read().filter((s) => s.path !== path));
}