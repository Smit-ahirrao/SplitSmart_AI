import { formatCurrency } from "@/lib/utils";

type StatCardsProps = {
  totalPooled: number;
  yourBalance: number;
  activeGroups: number;
  totalUnsettled: number;
};

const statItems = [
  { key: "totalPooled", title: "Total Pooled", icon: "account_balance", color: "bg-neo-yellow" },
  { key: "yourBalance", title: "Your Balance", icon: "savings", color: "bg-raised" },
  { key: "activeGroups", title: "Active Groups", icon: "groups", color: "bg-neo-sage" },
  { key: "totalUnsettled", title: "Total Unsettled", icon: "payments", color: "bg-neo-yellow" },
] as const;

export function StatCards(props: StatCardsProps) {
  return (
    <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {statItems.map((item) => {
        const value = props[item.key];
        const isCurrency = item.key !== "activeGroups";
        const isBalance = item.key === "yourBalance";
        const numVal = typeof value === "number" ? value : 0;

        return (
          <article
            key={item.key}
            className={`border-2 border-ink p-6 shadow-neo-md ${item.color} group relative overflow-hidden`}
          >
            <div className="absolute -right-4 -top-4 opacity-10 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-150">
              <span className={`material-symbols-outlined text-8xl ${item.color === 'bg-raised' ? 'text-ink' : 'text-ink-on-brand'}`}>{item.icon}</span>
            </div>

            <div className="relative z-10">
              <div className={`flex h-10 w-10 items-center justify-center border-2 border-ink shadow-neo-sm mb-4 ${item.color === 'bg-raised' ? 'bg-canvas text-ink' : 'bg-white text-ink-on-brand'}`}>
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
              </div>
              <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${item.color === 'bg-raised' ? 'text-ink/50' : 'text-ink-on-brand/50'}`}>
                {item.title}
              </p>
              <p
                className={`mt-2 text-3xl font-black tracking-tighter ${
                  item.color === 'bg-raised' ? 'text-ink' : 'text-ink-on-brand'
                } ${isBalance && numVal < 0 ? "!text-danger" : ""}`}
              >
                {isCurrency
                  ? `${isBalance && numVal > 0 ? "+" : ""}${formatCurrency(numVal)}`
                  : value}
              </p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
