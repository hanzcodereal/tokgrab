"use client";

import Icon from "./Icon";
import DownloadRow from "./DownloadRow";
import { downloadFile, type NotifyFn } from "@/lib/download";
import type { TiktokData } from "@/lib/types";

interface Props {
  data: TiktokData;
  notify: NotifyFn;
}

export default function ExtraSection({ data, notify }: Props) {
  const caption = data.title?.trim() ?? "";
  const thumbnail = data.cover || "";
  const originCover = data.origin_cover && data.origin_cover !== thumbnail ? data.origin_cover : "";
  const audioCover = data.music_info?.cover || "";

  function fallbackCopy(): boolean {
    const textarea = document.createElement("textarea");
    textarea.value = caption;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, caption.length);
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    document.body.removeChild(textarea);
    return copied;
  }

  async function copyCaption() {
    if (!caption) {
      notify("Caption kosong", "error");
      return;
    }

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(caption);
        notify("Caption disalin", "success");
        return;
      } catch {
        notify("Gagal menyalin caption", "error");
        return;
      }
    }

    const copied = fallbackCopy();
    notify(copied ? "Caption disalin" : "Gagal menyalin caption", copied ? "success" : "error");
  }

  const images = [
    { show: Boolean(thumbnail), label: "thumbnail", title: "Thumbnail", detail: "Gambar sampul video", url: thumbnail },
    { show: Boolean(originCover), label: "cover", title: "Cover asli", detail: "Gambar sampul versi asli", url: originCover },
    { show: Boolean(audioCover), label: "cover-audio", title: "Cover audio", detail: "Gambar sampul musik", url: audioCover },
  ].filter((item) => item.show);

  if (!caption && images.length === 0) return null;

  return (
    <section className="group" aria-labelledby="extra-title">
      <h2 className="group-title" id="extra-title">
        Lainnya
      </h2>
      <ul className="list">
        {caption && (
          <DownloadRow
            lead={
              <span className="row-icon">
                <Icon name="text" />
              </span>
            }
            title="Caption"
            detail="Salin teks caption"
            actionLabel="Salin"
            onAction={copyCaption}
          />
        )}
        {images.map((item) => (
          <DownloadRow
            key={item.label}
            lead={
              <span className="row-icon">
                <Icon name="image" />
              </span>
            }
            title={item.title}
            detail={item.detail}
            format="JPG"
            actionLabel="Unduh"
            onAction={() => downloadFile({ url: item.url, label: item.label }, "image", notify)}
          />
        ))}
      </ul>
    </section>
  );
}
