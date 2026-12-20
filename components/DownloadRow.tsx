import type { ReactNode } from "react";

interface DownloadRowProps {
  lead: ReactNode;
  title: string;
  detail: string;
  size?: string;
  format?: string;
  actionLabel: string;
  onAction: () => void;
}

export default function DownloadRow({
  lead,
  title,
  detail,
  size,
  format,
  actionLabel,
  onAction,
}: DownloadRowProps) {
  return (
    <li>
      <div className="row">
        {lead}
        <div className="row-text">
          <p className="row-title">{title}</p>
          <p className="row-detail">
            {detail}
            {size ? <span className="row-size">{size}</span> : null}
          </p>
        </div>
        {format ? <span className="tag">{format}</span> : null}
        <button
          type="button"
          className="btn-small"
          onClick={onAction}
          aria-label={`${actionLabel} ${title}`}
        >
          {actionLabel}
        </button>
      </div>
    </li>
  );
}
