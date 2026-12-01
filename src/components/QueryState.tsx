import type { ReactNode } from "react";
import { AlertTriangle, PackageSearch } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type LoadingVariant = "grid" | "detail";

interface QueryStateProps {
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isEmpty: boolean;
  emptyMessage?: string;
  loadingVariant?: LoadingVariant;
  children: ReactNode;
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" role="status" aria-label="Loading products">
      {Array.from({ length: 8 }, (_, index) => (
        <Card key={index} className="gap-0 overflow-hidden py-0">
          <Skeleton className="aspect-square w-full rounded-none" />
          <CardContent className="flex flex-col gap-2 py-4">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="mt-2 h-9 w-full" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2" role="status" aria-label="Loading product">
      <Skeleton className="aspect-square w-full" />
      <div className="flex flex-col gap-3">
        <Skeleton className="h-5 w-1/4" />
        <Skeleton className="h-9 w-3/4" />
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-10 w-1/2" />
      </div>
    </div>
  );
}

export default function QueryState({
  isLoading,
  isError,
  error,
  isEmpty,
  emptyMessage = "No products found.",
  loadingVariant = "grid",
  children,
}: QueryStateProps) {
  if (isLoading) {
    return loadingVariant === "grid" ? <GridSkeleton /> : <DetailSkeleton />;
  }

  if (isError) {
    return (
      <Card className="border-destructive/40" role="alert">
        <CardContent className="flex flex-col items-center gap-2 py-10 text-center">
          <AlertTriangle className="size-10 text-destructive" />
          <p className="font-semibold">Something went wrong</p>
          <p className="text-sm text-muted-foreground">{error?.message ?? "Unknown error."}</p>
        </CardContent>
      </Card>
    );
  }

  if (isEmpty) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-2 py-10 text-center">
          <PackageSearch className="size-10 text-brand-baby-blue" />
          <p className="font-semibold">{emptyMessage}</p>
        </CardContent>
      </Card>
    );
  }

  return children;
}
