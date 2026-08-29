import { Search, Bell, Plus } from "lucide-react";

export default function Topbar({ title, subtitle, action }) {
  return (
    <header className="sticky top-0 z-10 bg-paper/90 backdrop-blur border-b border-paper-line">
      <div className="flex items-center justify-between gap-4 px-5 md:px-9 py-5">
        <div>
          <h1 className="font-display text-2xl md:text-[1.7rem] font-semibold text-ink-950 tracking-tight">
            {title}
          </h1>
          {subtitle && <p className="text-[0.85rem] text-ink-700 mt-0.5">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-paper-dim border border-paper-line rounded-md px-3 py-2 w-56">
            <Search size={15} className="text-ink-600" />
            <input
              placeholder="Search records…"
              className="bg-transparent text-sm outline-none placeholder:text-ink-600 w-full"
            />
          </div>

          <button className="w-9 h-9 rounded-md border border-paper-line flex items-center justify-center text-ink-700 hover:bg-paper-dim transition-colors">
            <Bell size={16} />
          </button>

          {action && (
            <button className="flex items-center gap-1.5 bg-rust-600 hover:bg-rust-500 text-paper text-sm font-medium px-4 py-2.5 rounded-md transition-colors">
              <Plus size={15} />
              {action}
            </button>
          )}
        </div>
      </div>
      <div className="slat-divider mx-5 md:mx-9" />
    </header>
  );
}
