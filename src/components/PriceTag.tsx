import { discountPercent, type Product } from "@/data/products";
import type { Locale } from "@/i18n/config";
import { formatPrice } from "@/lib/format";

/**
 * Precio de una obra. Si está en oferta muestra el precio anterior tachado,
 * el % de descuento y el precio nuevo.
 */
export default function PriceTag({
  product,
  locale,
  size = "sm",
  className = "",
}: {
  product: Product;
  locale: Locale;
  size?: "sm" | "lg";
  className?: string;
}) {
  if (product.price === null) return null;
  const off = discountPercent(product);
  const big = size === "lg";

  if (off === null || !product.compareAtPrice) {
    return <span className={className}>{formatPrice(product.price, locale)}</span>;
  }

  return (
    <span className={`inline-flex flex-col gap-1 ${big ? "items-start" : "items-end"} ${className}`}>
      <span className={`flex items-center gap-2 ${big ? "text-base" : "text-[13px]"}`}>
        <s className="text-stone/80 decoration-stone/60">{formatPrice(product.compareAtPrice, locale)}</s>
        <span
          className={`rounded-full bg-sea/10 font-medium text-sea ${big ? "px-2.5 py-0.5 text-sm" : "px-2 py-px text-xs"}`}
        >
          {off}% OFF
        </span>
      </span>
      <span className="font-medium text-navy">{formatPrice(product.price, locale)}</span>
    </span>
  );
}
