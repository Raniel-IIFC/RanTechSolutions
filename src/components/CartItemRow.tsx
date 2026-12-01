import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import ProductImage from "@/components/ProductImage";
import { Button } from "@/components/ui/button";
import { formatPeso } from "@/lib/format";
import type { CartItem } from "@/types/cart";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartItemRow({ item, onUpdateQuantity, onRemove }: CartItemRowProps) {
  const { product, quantity } = item;
  const lineTotal = product.price * quantity;
  const isAtStockLimit = quantity >= product.stock;

  return (
    <div className="flex gap-3 py-4 sm:gap-4">
      <Link
        to={`/products/${product.id}`}
        className="size-20 shrink-0 overflow-hidden rounded-lg border sm:size-24"
      >
        <ProductImage key={product.image} src={product.image} alt={product.name} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link to={`/products/${product.id}`} className="line-clamp-2 font-semibold hover:text-primary">
              {product.name}
            </Link>
            <p className="text-sm text-muted-foreground">{formatPeso(product.price)} each</p>
          </div>
          <Button
            variant="destructive"
            size="icon-sm"
            aria-label={`Remove ${product.name} from cart`}
            onClick={() => onRemove(product.id)}
          >
            <Trash2 />
          </Button>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label={`Decrease quantity of ${product.name}`}
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
            >
              <Minus />
            </Button>
            <span className="w-8 text-center font-semibold" aria-live="polite">
              {quantity}
            </span>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label={`Increase quantity of ${product.name}`}
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              disabled={isAtStockLimit}
            >
              <Plus />
            </Button>
          </div>
          <span className="font-bold text-primary">{formatPeso(lineTotal)}</span>
        </div>
        {isAtStockLimit && <p className="text-xs text-destructive">Max stock reached ({product.stock})</p>}
      </div>
    </div>
  );
}
