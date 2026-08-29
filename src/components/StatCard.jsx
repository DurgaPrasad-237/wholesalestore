export default function StatCard({ eyebrow, value, delta, deltaTone = "positive", icon: Icon }) {
  return (
    <div className="bg-white border border-paper-line rounded-lg p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-[0.72rem] uppercase tracking-[0.1em] text-ink-600">{eyebrow}</p>
        {Icon && (
          <div className="w-8 h-8 rounded-md bg-paper-dim flex items-center justify-center text-ink-700">
            <Icon size={15} />
          </div>
        )}
      </div>
      <p className="font-display text-[1.85rem] font-semibold text-ink-950 tracking-tight">{value}</p>
      {delta && (
        <p className={`text-[0.78rem] font-mono ${deltaTone === "positive" ? "text-moss-600" : "text-clay-600"}`}>
          {delta}
        </p>
      )}
    </div>
  );
}
