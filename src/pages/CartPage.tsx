import { ArrowLeft, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import CartItemRow from "@/components/CartItemRow";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPeso } from "@/lib/format";
import { selectItemCount, selectSubtotal, useCartStore } from "@/store/cartStore";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const itemCount = useCartStore(selectItemCount);
  const subtotal = useCartStore(selectSubtotal);

  if (items.length === 0) {
    return (
      <section className="flex flex-col gap-6">
        <h1 className="text-3xl sm:text-4xl">Your Cart</h1>
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-14 text-center">
            <ShoppingBag className="size-14 text-brand-baby-blue" />
            <p className="text-lg font-semibold">Your cart is empty</p>
            <p className="max-w-sm text-sm text-muted-foreground">
              Looks like you have not added anything yet. Browse our gadgets and accessories to get started.
            </p>
            <Button asChild size="lg" className="mt-2">
              <Link to="/">Start Shopping</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl sm:text-4xl">Your Cart</h1>
          <p className="text-sm text-muted-foreground">
            {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>
        <Button variant="destructive" onClick={clearCart}>
          <Trash2 />
          Clear Cart
        </Button>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <Card className="py-2 lg:col-span-2">
          <CardContent>
            {items.map((item, index) => (
              <div key={item.product.id}>
                {index > 0 && <Separator />}
                <CartItemRow item={item} onUpdateQuantity={updateQuantity} onRemove={removeItem} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:sticky lg:top-24">
          <CardHeader>
            <CardTitle>
              <h2 className="text-xl">Order Summary</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Items</span>
              <span className="font-medium">{itemCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{formatPeso(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-medium text-primary">Free</span>
            </div>
            <Separator />
            <div className="flex items-baseline justify-between">
              <span className="font-semibold">Total</span>
              <span className="text-2xl font-bold text-primary">{formatPeso(subtotal)}</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button asChild variant="outline" size="lg" className="w-full">
              <Link to="/">
                <ArrowLeft />
                Continue Shopping
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
