"use client";

import { useEffect, useState } from "react";
import Icon, { type IconName } from "./Icon";

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  icon?: IconName;
}

export default function SafeImage({ src, alt, className = "", icon = "image" }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className={`${className} image-fallback`} role="img" aria-label={alt}>
        <Icon name={icon} size={20} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
