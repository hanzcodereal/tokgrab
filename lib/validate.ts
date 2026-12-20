const BLOCKED_HOSTS = /^(localhost|.+\.localhost|.+\.local|.+\.internal|.+\.lan)$/i;

export function isTiktokHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return host === "tiktok.com" || host.endsWith(".tiktok.com");
}

export function extractTiktokUrl(input: string): string | null {
  const tokens = input.trim().split(/\s+/);

  for (const token of tokens) {
    const cleaned = token.replace(/^[("'<[]+|[)"'>\].,;!?]+$/g, "");
    if (!/tiktok\.com/i.test(cleaned)) continue;

    const candidate = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;

    try {
      const parsed = new URL(candidate);
      if (isTiktokHost(parsed.hostname)) return parsed.toString();
    } catch {
      continue;
    }
  }

  return null;
}

export function parseRemoteUrl(value: string): URL | null {
  let parsed: URL;

  try {
    parsed = new URL(value);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  if (parsed.username || parsed.password) return null;

  const host = parsed.hostname;
  if (!host || !host.includes(".")) return null;
  if (host.includes(":") || /^\d+(\.\d+){3}$/.test(host)) return null;
  if (BLOCKED_HOSTS.test(host)) return null;

  return parsed;
}
