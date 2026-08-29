import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  Boxes,
  Receipt,
  Truck,
  Users,
  Package,
} from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutGrid, end: true },
  { to: "/inventory", label: "Inventory", icon: Boxes },
  { to: "/sales", label: "Sales", icon: Receipt },
  { to: "/purchases", label: "Purchases", icon: Truck },
  { to: "/customers", label: "Customers", icon: Users },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col w-64 shrink-0 bg-ink-950 text-paper h-screen sticky top-0">
      <div className="px-6 pt-7 pb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-sm bg-rust-500 flex items-center justify-center">
            <Package size={17} strokeWidth={2.25} className="text-ink-950" />
          </div>
          <div className="leading-tight">
            <p className="font-display text-[1.05rem] font-semibold tracking-tight">Sathya Whole Sales</p>
            <p className="text-[0.68rem] uppercase tracking-[0.14em] text-ink-600">Stock Ledger</p>
          </div>
        </div>
      </div>

      <div className="slat-divider mx-6 opacity-20" />

      <nav className="flex-1 px-3 py-5 flex flex-col gap-1">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3.5 py-2.5 rounded-md text-[0.9rem] transition-colors ${
                isActive
                  ? "bg-ink-800 text-paper"
                  : "text-ink-600 hover:text-paper hover:bg-ink-900"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={17} strokeWidth={2} className={isActive ? "text-rust-500" : ""} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-6 py-5">
        <div className="slat-divider opacity-20 mb-4" />
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-ink-800 flex items-center justify-center font-mono text-xs text-paper-dim">
            RK
          </div>
          <div className="leading-tight">
            <p className="text-[0.82rem] text-paper">Sathya</p>
            <p className="text-[0.68rem] text-ink-600">Owner</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
