"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Dashboard", icon: "space_dashboard" },
  { href: "/groups", label: "Groups", icon: "groups" },
  { href: "/history", label: "History", icon: "receipt_long" },
  { href: "/ai-insights", label: "Insights", icon: "auto_awesome" },
  { href: "/settings", label: "Settings", icon: "tune" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-20 z-40 hidden h-[calc(100vh-5rem)] w-64 flex-col border-r-4 border-ink bg-raised md:flex">
      {/* Motivational header card */}
      <div className="m-4 border-2 border-ink bg-neo-yellow p-6 shadow-neo-sm relative overflow-hidden">
        <div className="dot-pattern absolute inset-0 opacity-10 pointer-events-none" />
        <p className="relative z-10 text-[9px] font-black uppercase tracking-[0.3em] text-ink-on-brand/50">
          SYSTEM STATUS
        </p>
        <p className="relative z-10 mt-3 text-sm font-black uppercase leading-tight tracking-tight text-ink-on-brand">
          LIVE SETTLEMENTS & SMART SPLITTING ACTIVE.
        </p>
      </div>

      {/* Nav links */}
      <nav className="mt-2 flex-1 space-y-1 px-4">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 border-2 px-4 py-3 text-xs font-black uppercase tracking-widest transition-all duration-100 ${
                active
                  ? "bg-ink text-ink-invert border-ink shadow-neo-sm"
                  : "border-transparent text-ink-muted hover:border-ink hover:bg-neo-sage hover:text-ink-on-brand"
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar footer */}
      <div className="m-4 border-2 border-ink bg-raised p-4 shadow-neo-sm">
        <p className="text-[9px] font-black uppercase tracking-widest text-ink-muted">
          ENGINE
        </p>
        <p className="mt-2 text-xs font-black uppercase tracking-tight text-ink">SplitSmart v1.0.0</p>
      </div>
    </aside>
  );
}
