"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/groups", label: "Groups", icon: "groups" },
  { href: "/history", label: "History", icon: "receipt_long" },
  { href: "/ai-insights", label: "Insights", icon: "auto_awesome" },
  { href: "/settings", label: "Settings", icon: "tune" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-raised pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className={`flex flex-col items-center gap-0.5 py-4 text-[9px] font-black uppercase tracking-[0.15em] transition-all duration-100 ${
                active 
                  ? "bg-neo-yellow text-ink border-r-2 border-l-2 border-ink first:border-l-0 last:border-r-0" 
                  : "text-ink-muted hover:bg-neo-sage/10"
              }`}
            >
              <span
                className="material-symbols-outlined text-xl"
                style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="mt-1">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
