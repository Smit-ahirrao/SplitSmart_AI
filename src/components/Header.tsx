"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useTheme } from "@/components/ThemeProvider";

const navItems = [
  { href: "/", label: "Dashboard", icon: "space_dashboard" },
  { href: "/groups", label: "Groups", icon: "groups" },
  { href: "/history", label: "History", icon: "receipt_long" },
  { href: "/ai-insights", label: "Insights", icon: "auto_awesome" },
  { href: "/settings", label: "Settings", icon: "tune" },
];

export function Header() {
  const pathname = usePathname();
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav className="fixed inset-x-0 top-0 z-50 h-20 border-b-4 border-ink bg-raised">
      <div className="mx-auto flex h-full max-w-screen-2xl items-center justify-between px-4 md:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center border-4 border-ink bg-neo-yellow text-ink-on-brand shadow-neo-md active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all">
            <span className="material-symbols-outlined text-2xl font-black" style={{ fontVariationSettings: "'FILL' 1" }}>currency_rupee</span>
          </div>
          <div className="hidden sm:block">
            <span className="block text-2xl font-black uppercase tracking-tighter text-ink">SplitSmart</span>
            <span className="block text-[10px] font-black uppercase tracking-[0.3em] text-ink-muted">AI ENGINE ACTIVE</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`neo-push-button px-5 py-2.5 text-xs font-black uppercase tracking-widest ${
                  active
                    ? "bg-ink text-ink-invert"
                    : "bg-raised text-ink hover:bg-neo-yellow hover:text-ink-on-brand"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-raised text-ink shadow-neo-sm transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            <span className="material-symbols-outlined text-xl">
              {isDark ? "light_mode" : "dark_mode"}
            </span>
          </button>
          <div className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-neo-yellow text-sm font-black text-ink-on-brand shadow-neo-sm">
            AM
          </div>
        </div>
      </div>
    </nav>
  );
}
