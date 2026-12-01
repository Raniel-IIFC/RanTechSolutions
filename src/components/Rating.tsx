import { Star } from "lucide-react";

interface RatingProps {
  value: number;
  reviewCount?: number;
}

export default function Rating({ value, reviewCount }: RatingProps) {
  return (
    <span className="flex items-center gap-1 text-sm" aria-label={`Rated ${value} out of 5`}>
      <Star className="size-4 fill-brand-yellow text-brand-yellow" />
      <span className="font-semibold">{value.toFixed(1)}</span>
      {reviewCount !== undefined && <span className="text-muted-foreground">({reviewCount})</span>}
    </span>
  );
}
