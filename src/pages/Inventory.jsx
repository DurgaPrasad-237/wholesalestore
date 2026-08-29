import Topbar from "../components/Topbar";
import DataTable from "../components/DataTable";
import StatusPill from "../components/StatusPill";
import StockGauge from "../components/StockGauge";
import { inventory } from "../data/inventory";
import { formatCurrency } from "../utils/format";

const columns = [
  {
    key: "name",
    header: "Product",
    render: (row) => (
      <div>
        <p className="text-ink-950">{row.name}</p>
        <p className="text-[0.72rem] font-mono text-ink-600">{row.id} · {row.category}</p>
      </div>
    ),
  },
  { key: "warehouse", header: "Location" },
  {
    key: "stock",
    header: "Stock level",
    render: (row) => <StockGauge stock={row.stock} capacity={row.capacity} reorderAt={row.reorderAt} />,
  },
  {
    key: "cost",
    header: "Cost / Price",
    render: (row) => (
      <span className="font-mono text-[0.82rem]">
        {formatCurrency(row.cost)} <span className="text-ink-600">→</span> {formatCurrency(row.price)}
      </span>
    ),
  },
  { key: "status", header: "Status", render: (row) => <StatusPill value={row.status} /> },
];

export default function Inventory() {
  return (
    <>
      <Topbar title="Inventory" subtitle={`${inventory.length} SKUs across 3 warehouse bays`} action="Add product" />
      <main className="px-5 md:px-9 py-7">
        <DataTable columns={columns} rows={inventory} rowKey="id" />
      </main>
    </>
  );
}
