import { buildFilename } from "./format";
import type { DownloadKind } from "./types";
import type { NotificationType } from "@/hooks/useNotification";

export type NotifyFn = (message: string, type?: NotificationType) => void;

export interface DownloadItem {
  url: string;
  label: string;
}

function triggerDownload(url: string, filename: string): void {
  const proxyUrl = `/api/proxy?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(filename)}`;

  const link = document.createElement("a");
  link.href = proxyUrl;
  link.download = filename;
  link.rel = "noopener";
  link.style.display = "none";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function downloadFile(item: DownloadItem, kind: DownloadKind, notify: NotifyFn): void {
  if (!item.url) {
    notify("Link file tidak tersedia", "error");
    return;
  }

  triggerDownload(item.url, buildFilename(kind, item.label));
  notify("Unduhan dimulai", "info");
}

export function downloadAll(items: DownloadItem[], kind: DownloadKind, notify: NotifyFn): void {
  const valid = items.filter((item) => item.url);

  if (valid.length === 0) {
    notify("Link file tidak tersedia", "error");
    return;
  }

  notify(`Mengunduh ${valid.length} file`, "info");

  valid.forEach((item, index) => {
    window.setTimeout(() => {
      triggerDownload(item.url, buildFilename(kind, item.label));
    }, index * 600);
  });
}
