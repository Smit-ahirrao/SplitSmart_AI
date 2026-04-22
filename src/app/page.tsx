"use client";

import { useEffect, useState } from "react";

import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import { SettlementFlow } from "@/components/SettlementFlow";
import { StatCards } from "@/components/StatCards";
import { Expense, Group, SettlementSummary, SettingsPayload } from "@/types";

type DashboardState = {
  expenses: Expense[];
  settlements: SettlementSummary | null;
  groups: Group[];
  settings: SettingsPayload | null;
};

export default function HomePage() {
  const [state, setState] = useState<DashboardState>({
    expenses: [],
    settlements: null,
    groups: [],
    settings: null,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    setIsLoading(true);
    setError("");
    try {
      const [expensesRes, settlementsRes, groupsRes, settingsRes] = await Promise.all([
        fetch("/api/expenses"),
        fetch("/api/settlements"),
        fetch("/api/groups"),
        fetch("/api/settings"),
      ]);
      if (!expensesRes.ok || !settlementsRes.ok || !groupsRes.ok || !settingsRes.ok) {
        throw new Error("Failed");
      }
      const [expenses, settlements, groups, settings] = await Promise.all([
        expensesRes.json(),
        settlementsRes.json(),
        groupsRes.json(),
        settingsRes.json(),
      ]);
      setState({ expenses, settlements, groups, settings });
    } catch {
      setError("We could not load your dashboard just now. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadDashboard();
  }, []);

  const yourBalance = state.settlements?.balances[state.settings?.profileName ?? "Amit"] ?? 0;

  return (
    <div className="space-y-8 pb-12">
      {/* Hero — Flow of Funds */}
      <section className="border-4 border-ink bg-raised p-6 shadow-neo-lg relative overflow-hidden">
        <div className="dot-pattern absolute inset-0 opacity-10 pointer-events-none" />
        <div className="relative z-10 mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex border-2 border-ink bg-neo-yellow px-3 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-ink-on-brand shadow-neo-sm">
              Flow of Funds
            </div>
            <h1 className="mt-6 text-4xl font-black uppercase tracking-tighter text-ink md:text-6xl">
              Who pays next, <br className="hidden md:block" />
              <span className="bg-neo-yellow px-2 text-ink-on-brand">no math needed.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm font-bold uppercase tracking-tight text-ink-muted">
              Live settlements • Group balances • Instant insights.
            </p>
          </div>
        </div>
        <SettlementFlow
          settlements={state.settlements?.settlements ?? []}
          balances={state.settlements?.balances ?? {}}
          isLoading={isLoading}
        />
      </section>

      {/* Stats */}
      <StatCards
        totalPooled={state.settlements?.totalPooled ?? 0}
        yourBalance={yourBalance}
        activeGroups={state.settlements?.activeGroups ?? 0}
        totalUnsettled={state.settlements?.totalUnsettled ?? 0}
      />

      {/* Main grid — expenses + form */}
      <section className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="border-2 border-ink bg-raised p-6 shadow-neo-md">
          <div className="mb-6 flex items-center justify-between border-b-2 border-ink pb-4">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-ink">Activity</h2>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-ink/50">Real-time ledger audit.</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center border-2 border-ink bg-neo-yellow text-ink-on-brand shadow-neo-sm">
              <span className="material-symbols-outlined text-lg">receipt_long</span>
            </div>
          </div>
          {error ? (
            <div className="border-2 border-ink bg-danger/10 p-4 text-xs font-black uppercase text-danger">{error}</div>
          ) : (
            <ExpenseList
              expenses={state.expenses.slice(0, 8)}
              isLoading={isLoading}
              onDelete={async (id) => {
                await fetch(`/api/expenses/${id}`, { method: "DELETE" });
                await loadDashboard();
              }}
            />
          )}
        </div>

        <ExpenseForm
          members={state.settings?.members ?? []}
          groups={state.groups}
          onSuccess={loadDashboard}
        />
      </section>
    </div>
  );
}
