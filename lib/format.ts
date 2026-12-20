import type { DownloadKind } from "./types";

const decimal = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });

const UNITS = [
  { size: 1_000, suffix: " rb" },
  { size: 1_000_000, suffix: " jt" },
  { size: 1_000_000_000, suffix: " M" },
];

const EXTENSIONS: Record<DownloadKind, string> = {
  video: "mp4",
  audio: "mp3",
  image: "jpg",
};

export function formatNumber(num?: number): string {
  const n = Number(num);
  if (!Number.isFinite(n) || n <= 0) return "0";
  if (n < 1_000) return String(Math.floor(n));

  let index = UNITS.length - 1;
  while (index > 0 && n < UNITS[index].size) index -= 1;

  let value = Math.round((n / UNITS[index].size) * 10) / 10;
  if (value >= 1_000 && index < UNITS.length - 1) {
    index += 1;
    value = Math.round((n / UNITS[index].size) * 10) / 10;
  }

  return `${decimal.format(value)}${UNITS[index].suffix}`;
}

export function formatFileSize(bytes?: number): string {
  const b = Number(bytes);
  if (!Number.isFinite(b) || b <= 0) return "";
  if (b >= 1024 * 1024) return `${decimal.format(Math.round((b / (1024 * 1024)) * 10) / 10)} MB`;
  if (b >= 1024) return `${decimal.format(Math.round((b / 1024) * 10) / 10)} KB`;
  return `${b} B`;
}

export function formatDuration(seconds?: number): string {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const minutes = Math.floor(total / 60);
  const rest = String(total % 60).padStart(2, "0");
  return `${minutes}:${rest}`;
}

export function formatDate(timestamp?: number): string {
  if (!timestamp) return "";
  const date = new Date(timestamp * 1000);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function buildFilename(kind: DownloadKind, label: string): string {
  const stamp = Date.now().toString(36);
  return `tokgrab-${label}-${stamp}.${EXTENSIONS[kind]}`;
}
