import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import ProductImage from "@/components/ProductImage";
import ProductTagBadge from "@/components/ProductTagBadge";
import Rating from "@/components/Rating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { formatPeso } from "@/lib/format";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="group gap-0 overflow-hidden py-0 transition-shadow hover:shadow-lg hover:ring-2 hover:ring-brand-baby-blue">
      <Link to={`/products/${product.id}`} className="relative block border-b">
        <ProductImage
          key={product.image}
          src={product.image}
          alt={product.name}
          className="transition-transform duration-300 group-hover:scale-105"
        />
        {product.tag && <ProductTagBadge tag={product.tag} className="absolute top-3 left-3" />}
      </Link>
      <CardContent className="flex flex-1 flex-col gap-2 pt-4">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="outline" className="text-muted-foreground">
            {product.category}
          </Badge>
          <Rating value={product.rating} />
        </div>
        <Link to={`/products/${product.id}`} className="line-clamp-2 font-semibold hover:text-primary">
          {product.name}
        </Link>
        <p className="text-xs text-muted-foreground">{product.brand}</p>
        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-lg font-bold text-primary">{formatPeso(product.price)}</span>
          {product.originalPrice !== undefined && (
            <span className="text-sm text-muted-foreground line-through">{formatPeso(product.originalPrice)}</span>
          )}
        </div>
      </CardContent>
      <CardFooter className="pt-3 pb-4">
        <Button className="w-full" size="lg" onClick={() => onAddToCart(product)}>
          <ShoppingCart />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
