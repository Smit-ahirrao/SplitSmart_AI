"use client";

import { useEffect, useState } from "react";

import { formatCurrency } from "@/lib/utils";
import { InsightSummary, SettlementSummary } from "@/types";

export default function AIInsightsPage() {
  const [insights, setInsights] = useState<InsightSummary | null>(null);
  const [settlements, setSettlements] = useState<SettlementSummary | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const [insightsRes, settlementsRes] = await Promise.all([
        fetch("/api/insights"),
        fetch("/api/settlements"),
      ]);
      setInsights(await insightsRes.json());
      setSettlements(await settlementsRes.json());
    };

    void loadData();
  }, []);

  return (
    <div className="space-y-6">
      <section className="rounded-none border-2 border-ink bg-raised p-6 shadow-neo-md">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">AI Insights</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">Smart nudges for a fairer split.</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          These recommendations are generated from your current expense graph and settlement pattern.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="relative overflow-hidden border-2 border-ink bg-neo-yellow p-6 text-ink-on-brand shadow-neo-md">
          <div className="absolute right-0 top-0 -mr-6 -mt-6 rounded-full bg-ink/10 p-12 blur-xl" />
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-ink-on-brand/70">Top payer</p>
          <h2 className="mt-1.5 text-3xl font-black uppercase tracking-tight">
            {insights?.topPayer.name ?? "..."}
          </h2>
          <p className="mt-2 text-sm font-bold text-ink-on-brand/90">
            has paid the most so far at {formatCurrency(insights?.topPayer.amount ?? 0)}.
          </p>
        </article>
        
        <article className="rounded-none border-2 border-ink bg-raised p-6 shadow-neo-md">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-muted">
            Settlements Needed
          </p>
          <p className="mt-1.5 text-3xl font-extrabold tracking-tight text-ink">
            {insights?.settlementsNeeded ?? 0}
          </p>
          <p className="mt-2 text-xs font-semibold text-ink-muted">
            The current graph can be settled in this many minimum transactions.
          </p>
        </article>

        <article className="rounded-none border-2 border-ink bg-raised p-6 shadow-neo-md">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-muted">
            Food This Month
          </p>
          <p className="mt-1.5 text-3xl font-extrabold tracking-tight text-ink">
            {formatCurrency(insights?.monthlyCategoryBreakdown.Food ?? 0)}
          </p>
          <p className="mt-2 text-xs font-semibold text-ink-muted">
            Your biggest category is tracked in real time.
          </p>
        </article>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-none border-2 border-ink bg-raised p-6 shadow-neo-md">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">Fair Share Summary</h2>
          <div className="mt-5 space-y-4">
            {Object.entries(insights?.fairShareBreakdown ?? {}).map(([name, data]) => (
              <div key={name}>
                <div className="mb-1.5 flex items-center justify-between text-sm font-bold text-ink">
                  <span>{name}</span>
                  <span>{formatCurrency(data.contributed)}</span>
                </div>
                <div className="h-2.5 overflow-hidden border-2 border-ink bg-canvas">
                  <div
                    className="h-full bg-neo-sage transition-all duration-1000"
                    style={{
                      width: `${Math.min(
                        100,
                        data.fairShare > 0 ? (data.contributed / data.fairShare) * 100 : 0,
                      )}%`,
                    }}
                  />
                </div>
                <p className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                  Fair share: {formatCurrency(data.fairShare)} <span className="mx-1">•</span> Delta: {formatCurrency(data.delta)}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-none border-2 border-ink bg-raised p-6 shadow-neo-md">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">Best Settlement Path</h2>
          <div className="mt-5 space-y-3">
            {settlements?.settlements.length === 0 ? (
              <div className="border-2 border-ink bg-neo-sage/10 p-4 text-sm font-bold text-neo-sage">
                All settled up! None needed.
              </div>
            ) : (
              settlements?.settlements.map((s, idx) => (
                <div key={idx} className="flex items-center justify-between border-2 border-ink bg-canvas p-4 shadow-neo-sm">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-ink">
                    <span className="text-danger">{s.from}</span>
                    <span className="material-symbols-outlined text-[12px] text-ink-muted">arrow_forward_ios</span>
                    <span className="text-neo-sage">{s.to}</span>
                  </div>
                  <span className="border-2 border-ink bg-raised px-2 py-1 text-xs font-black shadow-neo-sm">
                    {formatCurrency(s.amount)}
                  </span>
                </div>
              ))
            )}
          </div>
        </article>
      </section>

      <section className="rounded-none border-2 border-ink bg-raised p-6 shadow-neo-md">
        <h2 className="text-xl font-extrabold tracking-tight text-ink">Spending Trends</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {Object.entries(insights?.categoryBreakdown ?? {}).map(([category, amount]) => (
            <article key={category} className="border-2 border-ink bg-canvas p-4 shadow-neo-sm">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-muted">
                {category}
              </p>
              <p className="mt-1.5 text-xl font-extrabold tracking-tight text-ink">
                {formatCurrency(amount)}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
