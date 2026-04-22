"use client";

import { useEffect, useMemo, useState } from "react";

import { formatCurrency, formatDate } from "@/lib/utils";
import { Expense, SettingsPayload } from "@/types";

export default function HistoryPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [settings, setSettings] = useState<SettingsPayload | null>(null);
  const [search, setSearch] = useState("");
  const [person, setPerson] = useState("");
  const [category, setCategory] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const loadData = async () => {
    const [expensesRes, settingsRes] = await Promise.all([
      fetch("/api/expenses"),
      fetch("/api/settings"),
    ]);
    setExpenses(await expensesRes.json());
    setSettings(await settingsRes.json());
  };

  useEffect(() => {
    void loadData();
  }, []);

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const matchesSearch =
        !search ||
        expense.name.toLowerCase().includes(search.toLowerCase()) ||
        expense.description?.toLowerCase().includes(search.toLowerCase());
      const matchesPerson = !person || expense.paidBy === person;
      const matchesCategory = !category || expense.category === category;
      const expenseDate = new Date(expense.date).getTime();
      const matchesStart = !startDate || expenseDate >= new Date(startDate).getTime();
      const matchesEnd = !endDate || expenseDate <= new Date(endDate).getTime() + 86_399_999;

      return matchesSearch && matchesPerson && matchesCategory && matchesStart && matchesEnd;
    });
  }, [category, endDate, expenses, person, search, startDate]);

  const inputCls = "border-2 border-ink bg-canvas px-4 py-2.5 text-sm outline-none transition-all focus:border-neo-yellow focus:shadow-neo-sm";

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="border-2 border-ink bg-raised p-6 shadow-neo-md">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-neo-yellow">History</p>
        <h1 className="mt-2 text-3xl font-black uppercase tracking-tight text-ink md:text-4xl">Your full transaction trail.</h1>
        <p className="mt-2 text-sm font-bold text-ink/70">
          Search any bill, filter by payer or category, and remove entries that should not stay in the ledger.
        </p>
      </section>

      {/* Filters */}
      <section className="grid gap-3 border-2 border-ink bg-raised p-5 shadow-neo-md lg:grid-cols-5">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search description"
          className={`${inputCls} lg:col-span-2`}
        />
        <select
          value={person}
          onChange={(e) => setPerson(e.target.value)}
          className={inputCls}
        >
          <option value="">All people</option>
          {settings?.members.map((member) => (
            <option key={member} value={member}>{member}</option>
          ))}
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={inputCls}
        >
          <option value="">All categories</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Groceries">Groceries</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>
        <div className="grid grid-cols-2 gap-3 lg:col-span-5 lg:grid-cols-[1fr_1fr_auto]">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className={inputCls}
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className={inputCls}
          />
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setPerson("");
              setCategory("");
              setStartDate("");
              setEndDate("");
            }}
            className="border-2 border-ink bg-neo-sage px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-ink-on-brand hover:bg-raised transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </section>

      {/* Table grid */}
      <section className="border-2 border-ink bg-raised shadow-neo-md">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-canvas border-b-2 border-ink">
              <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-ink/70">
                <th className="px-5 py-3.5 border-r-2 border-ink">Date</th>
                <th className="px-5 py-3.5 border-r-2 border-ink">Description</th>
                <th className="px-5 py-3.5 border-r-2 border-ink">Paid By</th>
                <th className="px-5 py-3.5 border-r-2 border-ink">Split With</th>
                <th className="px-5 py-3.5 border-r-2 border-ink">Amount</th>
                <th className="px-5 py-3.5 border-r-2 border-ink">Category</th>
                <th className="px-5 py-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-ink">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-sm text-ink-muted">
                    No transactions match your filters.
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((expense) => (
                  <tr key={expense.id} className="transition-colors hover:bg-canvas">
                    <td className="px-5 py-4 border-r-2 border-ink text-xs font-bold text-ink/70">{formatDate(expense.date)}</td>
                    <td className="px-5 py-4 border-r-2 border-ink">
                      <p className="text-sm font-black uppercase text-ink">{expense.name}</p>
                      {expense.description && <p className="text-xs font-bold text-ink/50 mt-0.5">{expense.description}</p>}
                    </td>
                    <td className="px-5 py-4 border-r-2 border-ink text-sm font-black uppercase text-ink">{expense.paidBy}</td>
                    <td className="px-5 py-4 border-r-2 border-ink text-xs font-bold text-ink/70">
                      {expense.splitWith.join(", ")}
                    </td>
                    <td className="px-5 py-4 border-r-2 border-ink text-sm font-black text-ink">{formatCurrency(expense.amount)}</td>
                    <td className="px-5 py-4 border-r-2 border-ink">
                      <span className="border-2 border-ink bg-neo-yellow px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.1em] text-ink-on-brand">
                        {expense.category}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch(`/api/expenses/${expense.id}`, { method: "DELETE" });
                          await loadData();
                        }}
                        className="border-2 border-ink bg-danger px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-white transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
