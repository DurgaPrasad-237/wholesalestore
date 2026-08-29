import Topbar from "../components/Topbar";
import DataTable from "../components/DataTable";
import StatusPill from "../components/StatusPill";
import { purchases, suppliers } from "../data/purchases";
import { formatCurrency, formatDate } from "../utils/format";

const columns = [
  { key: "id", header: "PO number", render: (row) => <span className="font-mono text-[0.82rem] text-ink-950">{row.id}</span> },
  { key: "date", header: "Date", render: (row) => <span className="font-mono text-[0.82rem] text-ink-600">{formatDate(row.date)}</span> },
  { key: "supplier", header: "Supplier" },
  { key: "items", header: "Items", render: (row) => <span className="font-mono">{row.items}</span> },
  { key: "amount", header: "Amount", render: (row) => <span className="font-mono text-ink-950">{formatCurrency(row.amount)}</span> },
  { key: "status", header: "Status", render: (row) => <StatusPill value={row.status} /> },
];

export default function Purchases() {
  return (
    <>
      <Topbar title="Purchases" subtitle={`${purchases.length} purchase orders across ${suppliers.length} suppliers`} action="New PO" />
      <main className="px-5 md:px-9 py-7 flex flex-col gap-6">
        <DataTable columns={columns} rows={purchases} rowKey="id" />

        <div className="bg-white border border-paper-line rounded-lg p-6">
          <h2 className="font-display text-lg font-semibold text-ink-950 mb-4">Supplier reliability</h2>
          <div className="flex flex-col gap-4">
            {suppliers.map((s) => (
              <div key={s.name} className="flex items-center gap-4">
                <div className="w-44 shrink-0">
                  <p className="text-[0.86rem] text-ink-950">{s.name}</p>
                  <p className="text-[0.72rem] text-ink-600">{s.category} · {s.leadTimeDays}d lead time</p>
                </div>
                <div className="flex-1 h-2 bg-paper-dim rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${s.reliability >= 90 ? "bg-moss-600" : s.reliability >= 80 ? "bg-indigo-500" : "bg-rust-500"}`}
                    style={{ width: `${s.reliability}%` }}
                  />
                </div>
                <span className="font-mono text-[0.8rem] text-ink-700 w-10 text-right">{s.reliability}%</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
