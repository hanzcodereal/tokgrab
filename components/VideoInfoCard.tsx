import SafeImage from "./SafeImage";
import { formatDate, formatDuration, formatNumber } from "@/lib/format";
import type { TiktokData } from "@/lib/types";

interface Props {
  data: TiktokData;
}

export default function VideoInfoCard({ data }: Props) {
  const images = data.images ?? [];
  const author = data.author ?? {};
  const date = formatDate(data.create_time);
  const region = data.region && data.region !== "-" ? data.region : "";

  const stats = [
    { label: "Ditonton", value: data.play_count },
    { label: "Suka", value: data.digg_count },
    { label: "Komentar", value: data.comment_count },
    { label: "Dibagikan", value: data.share_count },
    { label: "Diunduh", value: data.download_count },
    { label: "Disimpan", value: data.collect_count },
  ];

  return (
    <section className="media" aria-label="Info konten">
      <SafeImage src={data.cover || images[0]} alt="Thumbnail" className="media-cover" />

      <div className="media-body">
        <h1 className="media-title">{data.title || "Tanpa judul"}</h1>

        <div className="author">
          <SafeImage
            src={author.avatar}
            alt={author.nickname || "Avatar"}
            className="author-avatar"
            icon="video"
          />
          <div>
            <p className="author-name">{author.nickname || "Tidak diketahui"}</p>
            {author.unique_id && <p className="author-handle">@{author.unique_id}</p>}
          </div>
        </div>

        <ul className="meta">
          <li>{images.length > 0 ? `${images.length} foto` : formatDuration(data.duration)}</li>
          {date && <li>{date}</li>}
          {region && <li>{region}</li>}
        </ul>
      </div>

      <dl className="stats">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{formatNumber(stat.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
