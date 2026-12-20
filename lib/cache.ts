import type { TiktokData } from "./types";

const KEY = "tokgrab:result";

interface CachedResult {
  url: string;
  data: TiktokData;
}

export function saveResult(url: string, data: TiktokData): void {
  try {
    const payload: CachedResult = { url, data };
    sessionStorage.setItem(KEY, JSON.stringify(payload));
  } catch {
    return;
  }
}

export function loadResult(url: string): TiktokData | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw) as CachedResult;
    return cached.url === url ? cached.data : null;
  } catch {
    return null;
  }
}
