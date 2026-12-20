"use client";

import Icon from "./Icon";
import DownloadRow from "./DownloadRow";
import SafeImage from "./SafeImage";
import { formatFileSize } from "@/lib/format";
import { downloadAll, downloadFile, type NotifyFn } from "@/lib/download";
import type { TiktokData } from "@/lib/types";

interface Props {
  data: TiktokData;
  notify: NotifyFn;
}

export default function DownloadSection({ data, notify }: Props) {
  const images = data.images ?? [];

  if (images.length > 0) {
    return (
      <section className="group" aria-labelledby="photos-title">
        <h2 className="group-title" id="photos-title">
          Foto ({images.length})
        </h2>
        <ul className="gallery">
          {images.map((img, index) => (
            <li className="thumb" key={`${img}-${index}`}>
              <SafeImage src={img} alt={`Foto ${index + 1}`} className="thumb-image" />
              <button
                type="button"
                className="thumb-action"
                aria-label={`Unduh foto ${index + 1}`}
                onClick={() => downloadFile({ url: img, label: `foto-${index + 1}` }, "image", notify)}
              >
                <Icon name="download" size={18} />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn btn-secondary btn-block"
          onClick={() =>
            downloadAll(
              images.map((img, index) => ({ url: img, label: `foto-${index + 1}` })),
              "image",
              notify,
            )
          }
        >
          <Icon name="download" />
          Unduh semua foto
        </button>
      </section>
    );
  }

  const options = [
    { label: "hd", title: "Video HD", detail: "Tanpa watermark", url: data.hdplay, size: data.hd_size ?? data.size },
    { label: "standar", title: "Video standar", detail: "Tanpa watermark", url: data.play, size: data.size },
    { label: "watermark", title: "Video dengan watermark", detail: "Ada logo TikTok", url: data.wmplay, size: data.wm_size },
  ].filter((option) => Boolean(option.url));

  return (
    <section className="group" aria-labelledby="video-title">
      <h2 className="group-title" id="video-title">
        Video
      </h2>
      {options.length === 0 ? (
        <p className="empty">Tidak ada file video yang bisa diunduh dari link ini</p>
      ) : (
        <ul className="list">
          {options.map((option) => (
            <DownloadRow
              key={option.label}
              lead={
                <span className="row-icon">
                  <Icon name="video" />
                </span>
              }
              title={option.title}
              detail={option.detail}
              size={formatFileSize(option.size)}
              format="MP4"
              actionLabel="Unduh"
              onAction={() => downloadFile({ url: option.url ?? "", label: option.label }, "video", notify)}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
