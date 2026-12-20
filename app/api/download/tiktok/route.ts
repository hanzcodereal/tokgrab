import { NextRequest, NextResponse } from "next/server";
import type { TiktokApiResponse, TiktokData } from "@/lib/types";
import { extractTiktokUrl } from "@/lib/validate";

const UPSTREAM_API = "https://zelora-api.vercel.app/download/tiktok";
const UPSTREAM_TIMEOUT_MS = 20_000;

export const dynamic = "force-dynamic";

function fail(message: string, status: number) {
  return NextResponse.json<TiktokApiResponse>({ success: false, message }, { status });
}

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url");

  if (!rawUrl) {
    return fail('Parameter "url" wajib diisi', 400);
  }

  const url = extractTiktokUrl(rawUrl);

  if (!url) {
    return fail("Link harus berasal dari TikTok", 400);
  }

  try {
    const upstreamResponse = await fetch(`${UPSTREAM_API}?url=${encodeURIComponent(url)}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

    if (!upstreamResponse.ok) {
      return fail("Server penyedia data tidak merespons", 502);
    }

    const payload = await upstreamResponse.json();
    const result = payload?.result ?? payload;
    const data: TiktokData | null =
      result?.data && typeof result.data === "object" ? result.data : null;

    const succeeded =
      (payload?.status === true || payload?.success === true) &&
      (result?.code === undefined || result.code === 0) &&
      data !== null;

    if (!succeeded || !data) {
      const message = result?.msg || payload?.error || payload?.msg || "Gagal mengambil data dari TikTok";
      return fail(String(message), 422);
    }

    if (!Array.isArray(data.images)) {
      data.images = [];
    }

    return NextResponse.json<TiktokApiResponse>({ success: true, data });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return fail("Server penyedia data terlalu lama merespons", 504);
    }
    console.error("TikTok API error:", error);
    return fail("Terjadi kesalahan pada server", 500);
  }
}
