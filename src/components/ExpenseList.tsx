import { Expense } from "@/types";
import { formatCurrency, getCategoryIcon, getRelativeDateLabel } from "@/lib/utils";

type ExpenseListProps = {
  expenses: Expense[];
  isLoading?: boolean;
  onDelete?: (id: string) => void;
  compact?: boolean;
};

export function ExpenseList({ expenses, isLoading, onDelete, compact = false }: ExpenseListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-20 border-2 border-ink bg-raised shadow-neo-sm animate-pulse" />
        ))}
      </div>
    );
  }

  if (!expenses.length) {
    return (
      <div className="flex flex-col items-center border-2 border-dashed border-ink bg-raised p-10 text-center">
        <span className="material-symbols-outlined text-5xl text-ink">receipt_long</span>
        <h3 className="mt-4 text-2xl font-black uppercase tracking-tighter text-ink">No activity found</h3>
        <p className="mt-2 text-xs font-bold uppercase tracking-widest text-ink/50">
          The engine is idling. Add a bill to start.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <article
          key={expense.id}
          className="group flex items-center justify-between gap-4 border-2 border-ink bg-raised p-4 shadow-neo-sm transition-all duration-100 hover:shadow-neo-md"
        >
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-ink bg-neo-yellow text-ink-on-brand shadow-neo-sm">
              <span className="material-symbols-outlined text-xl">{getCategoryIcon(expense.category)}</span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-base font-black uppercase tracking-tight text-ink">{expense.name}</p>
              <div className="mt-1 flex items-center gap-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-ink/50">
                  BY {expense.paidBy.toUpperCase()} · {getRelativeDateLabel(expense.date).toUpperCase()}
                </p>
              </div>
              {!compact && (
                <div className="mt-2 inline-flex border-2 border-ink bg-neo-sage px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-ink-on-brand">
                  {expense.category}
                </div>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <div className="text-right">
              <p className="text-xl font-black tracking-tighter text-ink">{formatCurrency(expense.amount)}</p>
              <p className="mt-1 text-[9px] font-black uppercase tracking-widest text-ink/40">
                {formatCurrency(expense.amount / Math.max(expense.splitWith.length, 1))} / PP
              </p>
            </div>
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(expense.id)}
                aria-label={`Delete ${expense.name}`}
                className="flex h-9 w-9 items-center justify-center border-2 border-ink bg-raised text-ink shadow-neo-sm transition-all hover:bg-danger hover:text-white active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <span className="material-symbols-outlined text-lg">delete</span>
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
