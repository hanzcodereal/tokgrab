import { NextRequest, NextResponse } from "next/server";
import { parseRemoteUrl } from "@/lib/validate";

export const dynamic = "force-dynamic";

const CONNECT_TIMEOUT_MS = 15_000;
const MAX_REDIRECTS = 3;
const ALLOWED_TYPES = /^(video|audio|image)\/|^application\/octet-stream/i;

const TYPE_EXTENSIONS: Record<string, string> = {
  "video/mp4": "mp4",
  "video/quicktime": "mov",
  "video/webm": "webm",
  "audio/mpeg": "mp3",
  "audio/mp4": "m4a",
  "audio/aac": "aac",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function fail(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

function safeFilename(name: string, contentType: string): string {
  const cleaned = name.replace(/[^\w.-]+/g, "_").replace(/^\.+/, "").slice(0, 120) || "tokgrab-download";
  if (/\.[a-z0-9]{2,5}$/i.test(cleaned)) return cleaned;
  const extension = TYPE_EXTENSIONS[contentType.split(";")[0].trim().toLowerCase()];
  return extension ? `${cleaned}.${extension}` : cleaned;
}

async function fetchGuarded(start: URL, signal: AbortSignal): Promise<Response | null> {
  let current = start;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    const response = await fetch(current, { cache: "no-store", redirect: "manual", signal });

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) return null;
      const next = parseRemoteUrl(new URL(location, current).toString());
      if (!next) return null;
      current = next;
      continue;
    }

    return response;
  }

  return null;
}

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url");
  const rawName = request.nextUrl.searchParams.get("filename") ?? "";

  if (!rawUrl) {
    return fail('Parameter "url" wajib diisi', 400);
  }

  const target = parseRemoteUrl(rawUrl);

  if (!target) {
    return fail("Link file tidak valid", 400);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CONNECT_TIMEOUT_MS);

  try {
    const upstream = await fetchGuarded(target, controller.signal);
    clearTimeout(timer);

    if (!upstream || !upstream.ok || !upstream.body) {
      return fail("Gagal mengambil file", 502);
    }

    const contentType = upstream.headers.get("content-type") ?? "application/octet-stream";

    if (!ALLOWED_TYPES.test(contentType)) {
      return fail("Tipe file tidak didukung", 415);
    }

    const filename = safeFilename(rawName, contentType);
    const headers: Record<string, string> = {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    };

    const length = upstream.headers.get("content-length");
    if (length && !upstream.headers.get("content-encoding")) {
      headers["Content-Length"] = length;
    }

    return new NextResponse(upstream.body, { headers });
  } catch (error) {
    clearTimeout(timer);
    console.error("Proxy download error:", error);
    return fail("Terjadi kesalahan saat mengunduh file", 500);
  }
}
