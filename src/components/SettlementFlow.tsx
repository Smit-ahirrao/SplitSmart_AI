import { Settlement } from "@/types";
import { formatCurrency } from "@/lib/utils";

type SettlementFlowProps = {
  settlements: Settlement[];
  balances: Record<string, number>;
  isLoading?: boolean;
};

export function SettlementFlow({ settlements, balances, isLoading }: SettlementFlowProps) {
  if (isLoading) {
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="h-40 border-2 border-ink bg-raised shadow-neo-sm animate-pulse" />
        ))}
      </div>
    );
  }

  if (!settlements.length) {
    return (
      <div className="border-4 border-ink bg-neo-yellow p-1 shadow-neo-lg">
        <div className="flex flex-col items-center border-2 border-ink bg-raised p-12 text-center">
          <div className="flex h-20 w-20 items-center justify-center border-2 border-ink bg-neo-yellow text-ink-on-brand shadow-neo-sm">
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          </div>
          <h2 className="mt-6 text-4xl font-black uppercase tracking-tighter text-ink">All Settled Up!</h2>
          <p className="mt-3 max-w-md text-xs font-bold uppercase tracking-widest text-ink/50">
            The balance sheet is clean. Your crew is in perfect equilibrium.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {settlements.map((s, idx) => {
        const receiverCredit = balances[s.to] ?? s.amount;

        return (
          <article
            key={`${s.from}-${s.to}-${idx}`}
            className="group relative border-2 border-ink bg-raised shadow-neo-sm transition-all duration-200 hover:shadow-neo-md"
          >
            {/* Split background effect */}
            <div className="absolute inset-y-0 left-0 w-2 bg-danger border-r border-ink" />

            <div className="flex items-center gap-4 p-6 pl-8">
              {/* Sender */}
              <div className="flex-1">
                <p className="text-[10px] font-black uppercase tracking-widest text-ink/40">PAYS</p>
                <h3 className="mt-2 text-2xl font-black uppercase tracking-tighter text-danger">{s.from}</h3>
                <div className="mt-4 inline-flex items-center gap-2 border-2 border-ink bg-danger/10 px-3 py-1.5 text-sm font-black text-danger">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'wght' 700" }}>arrow_upward</span>
                  {formatCurrency(s.amount)}
                </div>
              </div>

              {/* Arrow */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex h-10 w-10 items-center justify-center border-2 border-ink bg-neo-yellow text-ink-on-brand shadow-neo-sm group-hover:translate-x-1 transition-transform">
                  <span className="material-symbols-outlined text-2xl font-bold">
                    arrow_forward
                  </span>
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-ink/30">TO</span>
              </div>

              {/* Receiver */}
              <div className="flex-1 text-right">
                <p className="text-[10px] font-black uppercase tracking-widest text-ink/40">RECEIVES</p>
                <h3 className="mt-2 text-2xl font-black uppercase tracking-tighter text-success">{s.to}</h3>
                <p className="mt-4 text-[10px] font-black uppercase tracking-widest text-ink/30">
                  CREDIT: {formatCurrency(receiverCredit)}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
