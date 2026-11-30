const KEY = "devgym:progress:v1";

export const storage = {
  load<T>(fallback: T): T {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
    } catch {
      return fallback;
    }
  },
  save<T>(value: T) {
    try { localStorage.setItem(KEY, JSON.stringify(value)); } catch { /* storage unavailable */ }
  }
};
