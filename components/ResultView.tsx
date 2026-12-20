"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import NavBar from "./NavBar";
import Footer from "./Footer";
import Notification from "./Notification";
import VideoInfoCard from "./VideoInfoCard";
import DownloadSection from "./DownloadSection";
import MusicSection from "./MusicSection";
import ExtraSection from "./ExtraSection";
import ErrorSection from "./ErrorSection";
import { useNotification } from "@/hooks/useNotification";
import { loadResult, saveResult } from "@/lib/cache";
import { extractTiktokUrl } from "@/lib/validate";
import type { TiktokApiResponse, TiktokData } from "@/lib/types";

type ViewState =
  | { status: "loading" }
  | { status: "ready"; data: TiktokData }
  | { status: "error"; message: string };

export default function ResultView() {
  const searchParams = useSearchParams();
  const rawUrl = searchParams.get("url");
  const { notification, notify } = useNotification();
  const [state, setState] = useState<ViewState>({ status: "loading" });

  useEffect(() => {
    const url = rawUrl ? extractTiktokUrl(rawUrl) : null;

    if (!url) {
      setState({ status: "error", message: "Link TikTok tidak ditemukan. Kembali ke beranda dan tempel link lagi" });
      return;
    }

    const cached = loadResult(url);

    if (cached) {
      setState({ status: "ready", data: cached });
      return;
    }

    const controller = new AbortController();
    setState({ status: "loading" });

    fetch(`/api/download/tiktok?url=${encodeURIComponent(url)}`, { signal: controller.signal })
      .then((response) => response.json() as Promise<TiktokApiResponse>)
      .then((json) => {
        if (json.success && json.data) {
          saveResult(url, json.data);
          setState({ status: "ready", data: json.data });
        } else {
          setState({ status: "error", message: json.message || "Gagal mengambil data" });
        }
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setState({ status: "error", message: "Koneksi bermasalah. Periksa internet lalu coba lagi" });
      });

    return () => controller.abort();
  }, [rawUrl]);

  return (
    <div className="app">
      <NavBar back={{ href: "/", label: "Beranda" }} />

      <main className="page">
        {state.status === "loading" && (
          <div className="state-loading">
            <span className="spinner" role="status" aria-label="Memuat hasil" />
          </div>
        )}

        {state.status === "error" && <ErrorSection message={state.message} />}

        {state.status === "ready" && (
          <div className="result">
            <VideoInfoCard data={state.data} />
            <div className="result-actions">
              <DownloadSection data={state.data} notify={notify} />
              <MusicSection data={state.data} notify={notify} />
              <ExtraSection data={state.data} notify={notify} />
            </div>
          </div>
        )}
      </main>

      <Footer />
      <Notification notification={notification} />
    </div>
  );
}
