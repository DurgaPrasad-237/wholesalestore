import { IndianRupee, Boxes, Users, AlertTriangle } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import StatusPill from "../components/StatusPill";
import StockGauge from "../components/StockGauge";
import { inventory, stockByCategory } from "../data/inventory";
import { sales, weeklySales } from "../data/sales";
import { formatCurrency, formatDate } from "../utils/format";

const lowStock = inventory.filter((i) => i.status !== "Healthy").sort((a, b) => a.stock - b.stock);
const recentSales = sales.slice(0, 5);
const weeklyTotal = weeklySales.reduce((sum, d) => sum + d.amount, 0);

export default function Dashboard() {
  return (
    <>
      <Topbar title="Dashboard" subtitle="Wednesday overview · Vasant Traders, Nagpur" action="New entry" />

      <main className="px-5 md:px-9 py-7 flex flex-col gap-7">
        {/* Stat row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard eyebrow="This week's sales" value={formatCurrency(weeklyTotal)} delta="+12.4% vs last week" icon={IndianRupee} />
          <StatCard eyebrow="SKUs tracked" value={inventory.length + " lines"} delta="8 categories" deltaTone="neutral" icon={Boxes} />
          <StatCard eyebrow="Active customers" value="5" delta="2 wholesale accounts overdue" deltaTone="negative" icon={Users} />
          <StatCard eyebrow="Low / critical stock" value={`${lowStock.length} items`} delta="Reorder recommended" deltaTone="negative" icon={AlertTriangle} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Sales chart */}
          <div className="lg:col-span-3 bg-white border border-paper-line rounded-lg p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-display text-lg font-semibold text-ink-950">Sales, last 7 days</h2>
                <p className="text-[0.8rem] text-ink-600">Wholesale + retail combined</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weeklySales} barCategoryGap="28%">
                <CartesianGrid vertical={false} stroke="#ddd6c5" />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#4a5568", fontSize: 12, fontFamily: "IBM Plex Mono" }}
                />
                <Tooltip
                  cursor={{ fill: "#eae5da" }}
                  formatter={(value) => [formatCurrency(value), "Sales"]}
                  contentStyle={{ borderRadius: 6, borderColor: "#ddd6c5", fontFamily: "Space Grotesk", fontSize: 13 }}
                />
                <Bar dataKey="amount" fill="#c96a41" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category breakdown */}
          <div className="lg:col-span-2 bg-white border border-paper-line rounded-lg p-6">
            <h2 className="font-display text-lg font-semibold text-ink-950 mb-1">Stock by category</h2>
            <p className="text-[0.8rem] text-ink-600 mb-5">Share of total warehouse volume</p>
            <div className="flex flex-col gap-4">
              {stockByCategory.map((c) => (
                <div key={c.category}>
                  <div className="flex justify-between text-[0.82rem] mb-1.5">
                    <span className="text-ink-900">{c.category}</span>
                    <span className="font-mono text-ink-600">{c.value}%</span>
                  </div>
                  <div className="h-2 bg-paper-dim rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${c.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Low stock */}
          <div className="lg:col-span-3 bg-white border border-paper-line rounded-lg overflow-hidden">
            <div className="px-6 py-5 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold text-ink-950">Reorder watchlist</h2>
                <p className="text-[0.8rem] text-ink-600">Items at or below reorder threshold first</p>
              </div>
            </div>
            <div className="slat-divider mx-6" />
            <div className="px-6 py-4 flex flex-col divide-y divide-paper-line">
              {lowStock.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-4 gap-4">
                  <div className="min-w-0">
                    <p className="text-[0.9rem] text-ink-950 truncate">{item.name}</p>
                    <p className="text-[0.72rem] font-mono text-ink-600">{item.id} · {item.warehouse}</p>
                  </div>
                  <StockGauge stock={item.stock} capacity={item.capacity} reorderAt={item.reorderAt} />
                </div>
              ))}
            </div>
          </div>

          {/* Recent sales */}
          <div className="lg:col-span-2 bg-white border border-paper-line rounded-lg overflow-hidden">
            <div className="px-6 py-5">
              <h2 className="font-display text-lg font-semibold text-ink-950">Recent invoices</h2>
              <p className="text-[0.8rem] text-ink-600">Latest 5 across all channels</p>
            </div>
            <div className="slat-divider mx-6" />
            <div className="px-6 py-4 flex flex-col divide-y divide-paper-line">
              {recentSales.map((s) => (
                <div key={s.id} className="flex items-center justify-between py-3.5 gap-3">
                  <div className="min-w-0">
                    <p className="text-[0.86rem] text-ink-950 truncate">{s.customer}</p>
                    <p className="text-[0.72rem] font-mono text-ink-600">{s.id} · {formatDate(s.date)}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono text-[0.86rem] text-ink-950">{formatCurrency(s.amount)}</p>
                    <StatusPill value={s.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
