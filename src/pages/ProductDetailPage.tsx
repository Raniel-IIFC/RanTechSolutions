import { useState } from "react";
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingCart } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useProductQuery } from "@/api/productQueries";
import ProductImage from "@/components/ProductImage";
import ProductTagBadge from "@/components/ProductTagBadge";
import QueryState from "@/components/QueryState";
import Rating from "@/components/Rating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPeso } from "@/lib/format";
import { selectQuantityInCart, useCartStore } from "@/store/cartStore";

interface ProductDetailParams extends Record<string, string | undefined> {
  id: string;
}

export default function ProductDetailPage() {
  const { id } = useParams<ProductDetailParams>();
  const { data: product, isLoading, isError, error } = useProductQuery(id);
  const addItem = useCartStore((s) => s.addItem);
  const quantityInCart = useCartStore(selectQuantityInCart(id ?? ""));
  const [quantity, setQuantity] = useState(1);
  const [lastAdded, setLastAdded] = useState<number | null>(null);

  const remainingStock = product ? product.stock - quantityInCart : 0;
  const isSoldOut = remainingStock <= 0;

  function changeQuantity(next: number) {
    setQuantity(Math.min(Math.max(next, 1), Math.max(remainingStock, 1)));
    setLastAdded(null);
  }

  function handleAddToCart() {
    if (!product || isSoldOut) return;
    const amount = Math.min(quantity, remainingStock);
    addItem(product, amount);
    setLastAdded(amount);
    setQuantity(1);
  }

  return (
    <section className="flex flex-col gap-6">
      <Button asChild variant="ghost" className="w-fit text-primary hover:bg-accent hover:text-primary">
        <Link to="/">
          <ArrowLeft />
          Back to shop
        </Link>
      </Button>

      <QueryState isLoading={isLoading} isError={isError} error={error} isEmpty={false} loadingVariant="detail">
        {product && (
          <div className="flex flex-col gap-6">
            <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
              <Card className="relative overflow-hidden py-0">
                <ProductImage key={product.image} src={product.image} alt={product.name} />
                {product.tag && <ProductTagBadge tag={product.tag} className="absolute top-4 left-4" />}
              </Card>

              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{product.category}</Badge>
                  <span className="text-sm text-muted-foreground">by {product.brand}</span>
                </div>
                <h1 className="text-3xl leading-tight sm:text-4xl">{product.name}</h1>
                <Rating value={product.rating} reviewCount={product.reviewCount} />

                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-bold text-primary">{formatPeso(product.price)}</span>
                  {product.originalPrice !== undefined && (
                    <>
                      <span className="text-lg text-muted-foreground line-through">
                        {formatPeso(product.originalPrice)}
                      </span>
                      <Badge className="bg-brand-yellow text-brand-yellow-foreground">
                        Save {formatPeso(product.originalPrice - product.price)}
                      </Badge>
                    </>
                  )}
                </div>

                <p className="text-muted-foreground">{product.description}</p>

                <Separator />

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className={isSoldOut ? "font-semibold text-destructive" : "font-semibold text-foreground"}>
                    {isSoldOut ? "No more stock available" : `${remainingStock} available`}
                  </span>
                  {quantityInCart > 0 && (
                    <span className="text-muted-foreground">
                      In your cart: <span className="font-semibold text-primary">{quantityInCart}</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-1">
                    <Button
                      variant="outline"
                      size="icon-lg"
                      aria-label="Decrease quantity"
                      onClick={() => changeQuantity(quantity - 1)}
                      disabled={quantity <= 1 || isSoldOut}
                    >
                      <Minus />
                    </Button>
                    <span className="w-12 text-center text-lg font-semibold" aria-live="polite">
                      {quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon-lg"
                      aria-label="Increase quantity"
                      onClick={() => changeQuantity(quantity + 1)}
                      disabled={quantity >= remainingStock || isSoldOut}
                    >
                      <Plus />
                    </Button>
                  </div>
                  <Button size="lg" className="h-11 flex-1 text-base" onClick={handleAddToCart} disabled={isSoldOut}>
                    <ShoppingCart />
                    Add to Cart
                  </Button>
                </div>

                {lastAdded !== null && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-accent px-4 py-3 text-sm text-accent-foreground">
                    <span className="flex items-center gap-2 font-medium">
                      <CheckCircle2 className="size-4" />
                      Added {lastAdded} to your cart.
                    </span>
                    <Button asChild size="sm" variant="secondary">
                      <Link to="/cart">View Cart</Link>
                    </Button>
                  </div>
                )}
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>
                  <h2 className="text-xl">Specifications</h2>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="divide-y">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="font-semibold text-muted-foreground">{spec.label}</dt>
                      <dd className="sm:col-span-2">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </div>
        )}
      </QueryState>
    </section>
  );
}
