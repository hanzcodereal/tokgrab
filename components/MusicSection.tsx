"use client";

import DownloadRow from "./DownloadRow";
import SafeImage from "./SafeImage";
import { downloadFile, type NotifyFn } from "@/lib/download";
import type { TiktokData } from "@/lib/types";

interface Props {
  data: TiktokData;
  notify: NotifyFn;
}

export default function MusicSection({ data, notify }: Props) {
  const info = data.music_info;
  const url = data.music || info?.play || "";

  if (!url) return null;

  return (
    <section className="group" aria-labelledby="audio-title">
      <h2 className="group-title" id="audio-title">
        Audio
      </h2>
      <ul className="list list-media">
        <DownloadRow
          lead={<SafeImage src={info?.cover} alt="Cover audio" className="row-cover" icon="music" />}
          title={info?.title || "Audio asli"}
          detail={info?.author || "Audio yang dipakai di video"}
          format="MP3"
          actionLabel="Unduh"
          onAction={() => downloadFile({ url, label: "audio" }, "audio", notify)}
        />
      </ul>
    </section>
  );
}
