"use client";

import { useMemo, useState } from "react";
import { ExpenseCategory, Group } from "@/types";

const categories: ExpenseCategory[] = ["Food", "Transport", "Groceries", "Entertainment", "Other"];

type ExpenseFormProps = {
  members: string[];
  groups: Group[];
  onSuccess: () => Promise<void> | void;
};

const initialForm = {
  name: "",
  amount: "",
  paidBy: "",
  category: "Food" as ExpenseCategory,
  description: "",
  groupId: "",
};

export function ExpenseForm({ members, groups, onSuccess }: ExpenseFormProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState(() => ({
    ...initialForm,
    paidBy: members[0] ?? "",
  }));
  const [selectedMembers, setSelectedMembers] = useState<string[]>(members);

  const isAllSelected = useMemo(
    () => members.length > 0 && selectedMembers.length === members.length,
    [members, selectedMembers],
  );

  const resetForm = () => {
    setForm({ ...initialForm, paidBy: members[0] ?? "" });
    setSelectedMembers(members);
    setError("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const response = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        amount: Number(form.amount),
        splitWith: selectedMembers,
        groupId: form.groupId || null,
      }),
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => null);
      setError(payload?.error ?? "Something went wrong while adding the expense.");
      setIsSubmitting(false);
      return;
    }

    resetForm();
    setIsSheetOpen(false);
    setIsSubmitting(false);
    await onSuccess();
  };

  const toggleMember = (member: string) => {
    setSelectedMembers((cur) =>
      cur.includes(member) ? cur.filter((v) => v !== member) : [...cur, member],
    );
  };

  const inputCls = "w-full border-2 border-ink bg-raised px-4 py-3 text-sm font-bold text-ink outline-none transition-all placeholder:text-ink/30 focus:shadow-neo-sm focus:translate-x-[-1px] focus:translate-y-[-1px]";

  const formBody = (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="expense-name" className="mb-2 block text-[10px] font-black uppercase tracking-widest text-ink">
          BILL NAME
        </label>
        <input
          id="expense-name"
          value={form.name}
          onChange={(e) => setForm((c) => ({ ...c, name: e.target.value }))}
          placeholder="Dinner at Social"
          className={inputCls}
          required
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="expense-amount" className="mb-2 block text-[10px] font-black uppercase tracking-widest text-ink">
            AMOUNT (₹)
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-black text-ink">₹</span>
            <input
              id="expense-amount"
              type="number"
              min="1"
              value={form.amount}
              onChange={(e) => setForm((c) => ({ ...c, amount: e.target.value }))}
              placeholder="1250"
              className={`${inputCls} pl-8`}
              required
            />
          </div>
        </div>
        <div>
          <label htmlFor="expense-paid-by" className="mb-2 block text-[10px] font-black uppercase tracking-widest text-ink">
            PAID BY
          </label>
          <select
            id="expense-paid-by"
            value={form.paidBy}
            onChange={(e) => setForm((c) => ({ ...c, paidBy: e.target.value }))}
            className={inputCls}
          >
            {members.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="expense-category" className="mb-2 block text-[10px] font-black uppercase tracking-widest text-ink">
            CATEGORY
          </label>
          <select
            id="expense-category"
            value={form.category}
            onChange={(e) => setForm((c) => ({ ...c, category: e.target.value as ExpenseCategory }))}
            className={inputCls}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="expense-group" className="mb-2 block text-[10px] font-black uppercase tracking-widest text-ink">
            GROUP
          </label>
          <select
            id="expense-group"
            value={form.groupId}
            onChange={(e) => setForm((c) => ({ ...c, groupId: e.target.value }))}
            className={inputCls}
          >
            <option value="">No group</option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="expense-description" className="mb-2 block text-[10px] font-black uppercase tracking-widest text-ink">
          NOTES
        </label>
        <textarea
          id="expense-description"
          rows={2}
          value={form.description}
          onChange={(e) => setForm((c) => ({ ...c, description: e.target.value }))}
          placeholder="Optional note"
          className={inputCls}
        />
      </div>
      <div>
        <p className="mb-2 text-[10px] font-black uppercase tracking-widest text-ink">SPLIT WITH</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedMembers(isAllSelected ? [] : members)}
            className={`border-2 border-ink px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${
              isAllSelected
                ? "bg-neo-yellow text-ink-on-brand shadow-neo-sm"
                : "bg-raised text-ink hover:bg-neo-sage hover:text-ink-on-brand"
            }`}
          >
            ALL
          </button>
          {members.map((m) => {
            const active = selectedMembers.includes(m);
            return (
              <button
                key={m}
                type="button"
                onClick={() => toggleMember(m)}
                className={`border-2 border-ink px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                  active
                    ? "bg-neo-yellow text-ink-on-brand shadow-neo-sm"
                    : "bg-raised text-ink hover:bg-neo-sage hover:text-ink-on-brand"
                }`}
              >
                {m}
              </button>
            );
          })}
        </div>
      </div>
      {error && <p className="text-xs font-black uppercase tracking-tight text-danger">{error}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full neo-push-button bg-neo-yellow py-4 text-xs font-black uppercase tracking-[0.2em] text-ink-on-brand disabled:opacity-50"
      >
        {isSubmitting ? "SPLITTING..." : "SPLIT BILL NOW"}
      </button>
    </form>
  );

  return (
    <>
      <div className="hidden xl:block">
        <div className="sticky top-28 border-2 border-ink bg-raised p-6 shadow-neo-md">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center border-2 border-ink bg-neo-yellow text-ink-on-brand shadow-neo-sm">
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tighter text-ink">New Expense</h2>
          </div>
          <p className="mb-6 text-[10px] font-bold uppercase tracking-widest text-ink/50">Smart splitting engine active.</p>
          {formBody}
        </div>
      </div>

      <button
        type="button"
        aria-label="Add expense"
        onClick={() => setIsSheetOpen(true)}
        className="fixed bottom-24 right-6 z-40 flex h-16 w-16 items-center justify-center border-2 border-ink bg-neo-yellow text-ink-on-brand shadow-neo-md transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none md:hidden"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>

      {isSheetOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-ink/60 backdrop-blur-sm md:hidden" onClick={() => setIsSheetOpen(false)}>
          <div
            className="w-full border-t-4 border-ink bg-raised p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-6 h-2 w-16 border-2 border-ink bg-neo-yellow" />
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-3xl font-black uppercase tracking-tighter text-ink">Split Bill</h2>
              <button
                type="button"
                onClick={() => setIsSheetOpen(false)}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center border-2 border-ink bg-raised text-ink shadow-neo-sm"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>
            <div className="max-h-[75vh] overflow-y-auto pb-4">{formBody}</div>
          </div>
        </div>
      )}
    </>
  );
}
