import { cn } from "@/lib/utils";
import { useState } from "react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className,
  fallbackSrc = "/assets/images/placeholder.svg",
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  return (
    <img
      src={error ? fallbackSrc : src}
      alt={alt}
      className={cn("object-cover", className)}
      loading="lazy"
      onError={() => setError(true)}
    />
  );
}
