import { SearchX } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFoundPage() {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-3 py-14 text-center">
        <SearchX className="size-14 text-brand-baby-blue" />
        <h1 className="text-3xl">Page Not Found</h1>
        <p className="max-w-sm text-sm text-muted-foreground">The page you are looking for does not exist.</p>
        <Button asChild size="lg" className="mt-2">
          <Link to="/">Back to Shop</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
