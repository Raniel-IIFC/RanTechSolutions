import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function ProductImage({ src, alt, className }: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex aspect-square w-full flex-col items-center justify-center gap-2 bg-muted p-4 text-center text-muted-foreground",
          className
        )}
      >
        <ImageOff className="size-8" />
        <span className="line-clamp-2 text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={cn("aspect-square w-full bg-white object-contain", className)}
    />
  );
}
