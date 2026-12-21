import { priceListDate } from "@/lib/estates";

export function PriceNote({ className = "" }: { className?: string }) {
  return (
    <p className={`max-w-[44em] border-l-4 border-orange pl-5 text-soft ${className}`}>
      Prices and sizes are from our {priceListDate} list and can change. Before you pay anything, ask us to confirm in writing what the price covers, whether it is still available and which title document applies.
    </p>
  );
}
