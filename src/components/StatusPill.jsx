const TONES = {
  Healthy: "bg-moss-100 text-moss-600",
  Paid: "bg-moss-100 text-moss-600",
  Received: "bg-moss-100 text-moss-600",

  Low: "bg-rust-100 text-rust-600",
  Pending: "bg-rust-100 text-rust-600",
  "In Transit": "bg-indigo-100 text-indigo-600",

  Critical: "bg-clay-100 text-clay-600",
  Overdue: "bg-clay-100 text-clay-600",
  Cancelled: "bg-clay-100 text-clay-600",

  Wholesale: "bg-indigo-100 text-indigo-600",
  Retail: "bg-paper-dim text-ink-700",
};

export default function StatusPill({ value }) {
  const tone = TONES[value] || "bg-paper-dim text-ink-700";
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[0.72rem] font-medium ${tone}`}>
      {value}
    </span>
  );
}
