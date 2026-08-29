import Topbar from "../components/Topbar";
import DataTable from "../components/DataTable";
import StatusPill from "../components/StatusPill";
import { customers } from "../data/customers";
import { formatCurrency, formatDate } from "../utils/format";

const columns = [
  {
    key: "name",
    header: "Customer",
    render: (row) => (
      <div>
        <p className="text-ink-950">{row.name}</p>
        <p className="text-[0.72rem] font-mono text-ink-600">{row.id} · {row.city}</p>
      </div>
    ),
  },
  { key: "type", header: "Type", render: (row) => <StatusPill value={row.type} /> },
  { key: "orders", header: "Orders", render: (row) => <span className="font-mono">{row.orders}</span> },
  { key: "lifetime", header: "Lifetime value", render: (row) => <span className="font-mono text-ink-950">{formatCurrency(row.lifetime)}</span> },
  {
    key: "outstanding",
    header: "Outstanding",
    render: (row) => (
      <span className={`font-mono ${row.outstanding > 0 ? "text-clay-600" : "text-ink-600"}`}>
        {row.outstanding > 0 ? formatCurrency(row.outstanding) : "—"}
      </span>
    ),
  },
  { key: "lastOrder", header: "Last order", render: (row) => <span className="font-mono text-[0.82rem] text-ink-600">{formatDate(row.lastOrder)}</span> },
];

export default function Customers() {
  return (
    <>
      <Topbar title="Customers" subtitle={`${customers.length} accounts on file`} action="Add customer" />
      <main className="px-5 md:px-9 py-7">
        <DataTable columns={columns} rows={customers} rowKey="id" />
      </main>
    </>
  );
}
