import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { selectItemCount, useCartStore } from "@/store/cartStore";

export default function CartBadge() {
  const itemCount = useCartStore(selectItemCount);

  return (
    <Button asChild variant="ghost" size="lg" className="relative text-primary hover:bg-accent hover:text-primary">
      <Link to="/cart" aria-label={`Cart, ${itemCount} items`}>
        <ShoppingCart className="size-5" />
        <span className="hidden font-semibold sm:inline">Cart</span>
        {itemCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 flex min-w-5 items-center justify-center rounded-full bg-brand-yellow px-1 text-xs font-bold text-brand-yellow-foreground">
            {itemCount}
          </span>
        )}
      </Link>
    </Button>
  );
}
