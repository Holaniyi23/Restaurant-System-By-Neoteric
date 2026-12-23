import { useState } from "react";
import { cn } from "@/utils/helpers";

interface SiteImageProps {
  src?: string;
  alt: string;
  fallback?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

export function SiteImage({ src, alt, fallback, className, imgClassName, eager = false }: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-[#e8dcc8] via-[#d9c7ae] to-[#b99b76] p-4 text-center",
          className
        )}
      >
        <span className="font-serif text-sm leading-snug text-[#3b3228]">{fallback ?? alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cn("h-full w-full object-cover", imgClassName, className)}
      onError={() => setFailed(true)}
    />
  );
}