// Signature element: stock levels rendered as a row of "crates" (pallet gauge)
// rather than a generic progress bar — each slat = ~10% of capacity.
export default function StockGauge({ stock, capacity, reorderAt }) {
  const totalSlats = 10;
  const filledRatio = Math.min(stock / capacity, 1);
  const filledSlats = Math.round(filledRatio * totalSlats);
  const reorderRatio = reorderAt / capacity;

  let tone = "bg-moss-600";
  if (stock <= reorderAt) tone = "bg-clay-600";
  else if (filledRatio < 0.35) tone = "bg-rust-500";

  return (
    <div className="flex flex-col gap-1.5 w-40">
      <div className="flex gap-[3px]">
        {Array.from({ length: totalSlats }).map((_, i) => (
          <div
            key={i}
            className={`h-3 flex-1 rounded-[1px] ${i < filledSlats ? tone : "bg-paper-dim border border-paper-line"}`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between font-mono text-[0.68rem] text-ink-600">
        <span>{stock}/{capacity}</span>
        <span>reorder @ {reorderAt}</span>
      </div>
    </div>
  );
}
