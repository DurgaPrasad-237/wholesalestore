import Topbar from "../components/Topbar";
import DataTable from "../components/DataTable";
import StatusPill from "../components/StatusPill";
import { sales } from "../data/sales";
import { formatCurrency, formatDate } from "../utils/format";

const columns = [
  { key: "id", header: "Invoice", render: (row) => <span className="font-mono text-[0.82rem] text-ink-950">{row.id}</span> },
  { key: "date", header: "Date", render: (row) => <span className="font-mono text-[0.82rem] text-ink-600">{formatDate(row.date)}</span> },
  { key: "customer", header: "Customer" },
  { key: "channel", header: "Channel", render: (row) => <StatusPill value={row.channel} /> },
  { key: "items", header: "Items", render: (row) => <span className="font-mono">{row.items}</span> },
  { key: "amount", header: "Amount", render: (row) => <span className="font-mono text-ink-950">{formatCurrency(row.amount)}</span> },
  { key: "status", header: "Status", render: (row) => <StatusPill value={row.status} /> },
];

const total = sales.reduce((sum, s) => sum + s.amount, 0);

export default function Sales() {
  return (
    <>
      <Topbar title="Sales" subtitle={`${sales.length} invoices · ${formatCurrency(total)} total`} action="New sale" />
      <main className="px-5 md:px-9 py-7">
        <DataTable columns={columns} rows={sales} rowKey="id" />
      </main>
    </>
  );
}
