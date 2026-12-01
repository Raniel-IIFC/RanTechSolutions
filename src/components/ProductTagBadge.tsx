import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ProductTag } from "@/types/product";

interface ProductTagBadgeProps {
  tag: ProductTag;
  className?: string;
}

const TAG_STYLES: Record<ProductTag, string> = {
  Sale: "bg-brand-yellow text-brand-yellow-foreground",
  New: "bg-brand-baby-blue text-secondary-foreground",
  "Best Seller": "bg-primary text-primary-foreground",
};

export default function ProductTagBadge({ tag, className }: ProductTagBadgeProps) {
  return <Badge className={cn(TAG_STYLES[tag], "font-semibold", className)}>{tag}</Badge>;
}
