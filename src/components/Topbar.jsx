import { Search, Bell, Plus, Menu } from "lucide-react";
import { useSidebar } from "../hooks/useSidebar";

export default function Topbar({ title, subtitle, action }) {
  const { open } = useSidebar();

  return (
    <header className="sticky top-0 z-20 bg-paper/90 backdrop-blur border-b border-paper-line">
      <div className="flex items-center justify-between gap-4 px-5 md:px-9 py-5">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={open}
            className="md:hidden w-9 h-9 shrink-0 rounded-md border border-paper-line flex items-center justify-center text-ink-900 hover:bg-paper-dim transition-colors"
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-2xl md:text-[1.7rem] font-semibold text-ink-950 tracking-tight truncate">
              {title}
            </h1>
            {subtitle && <p className="text-[0.85rem] text-ink-700 mt-0.5 truncate">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-2 bg-paper-dim border border-paper-line rounded-md px-3 py-2 w-56">
            <Search size={15} className="text-ink-600" />
            <input
              placeholder="Search records…"
              className="bg-transparent text-sm outline-none placeholder:text-ink-600 w-full"
            />
          </div>

          <button className="hidden sm:flex w-9 h-9 rounded-md border border-paper-line items-center justify-center text-ink-700 hover:bg-paper-dim transition-colors">
            <Bell size={16} />
          </button>

          {action && (
            <button className="flex items-center gap-1.5 bg-rust-600 hover:bg-rust-500 text-paper text-sm font-medium px-3.5 md:px-4 py-2.5 rounded-md transition-colors whitespace-nowrap">
              <Plus size={15} />
              <span className="hidden sm:inline">{action}</span>
            </button>
          )}
        </div>
      </div>
      <div className="slat-divider mx-5 md:mx-9" />
    </header>
  );
}
