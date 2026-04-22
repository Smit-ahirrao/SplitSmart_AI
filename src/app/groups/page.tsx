"use client";

import { useEffect, useMemo, useState } from "react";

import { ExpenseList } from "@/components/ExpenseList";
import { formatCurrency, getInitials } from "@/lib/utils";
import { Expense, Group, SettlementSummary, SettingsPayload } from "@/types";

export default function GroupsPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [settings, setSettings] = useState<SettingsPayload | null>(null);
  const [settlements, setSettlements] = useState<SettlementSummary | null>(null);
  const [selectedGroupId, setSelectedGroupId] = useState<string>("");
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [groupName, setGroupName] = useState("");
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    setIsLoading(true);
    setError("");
    try {
      const [groupsRes, expensesRes, settingsRes, settlementsRes] = await Promise.all([
        fetch("/api/groups"),
        fetch("/api/expenses"),
        fetch("/api/settings"),
        fetch("/api/settlements"),
      ]);

      if (!groupsRes.ok || !expensesRes.ok || !settingsRes.ok || !settlementsRes.ok) {
        throw new Error("Failed");
      }

      const [groupsData, expensesData, settingsData, settlementsData] = await Promise.all([
        groupsRes.json(),
        expensesRes.json(),
        settingsRes.json(),
        settlementsRes.json(),
      ]);

      setGroups(groupsData);
      setExpenses(expensesData);
      setSettings(settingsData);
      setSettlements(settlementsData);
      setSelectedGroupId((cur) => cur || groupsData[0]?.id || "");
      setSelectedMembers(settingsData.members);
    } catch {
      setError("We could not load your groups right now.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedGroup = groups.find((group) => group.id === selectedGroupId) ?? null;
  const groupExpenses = useMemo(
    () => expenses.filter((expense) => expense.groupId === selectedGroupId),
    [expenses, selectedGroupId],
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 border-2 border-ink bg-raised p-6 shadow-neo-md md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-neo-yellow">
            Groups
          </p>
          <h1 className="mt-2 text-3xl font-black uppercase tracking-tight text-ink md:text-4xl">Every split lives in its own lane.</h1>
          <p className="mt-2 max-w-2xl text-sm font-bold text-ink/70">
            Keep trips, flat expenses, and office plans separate.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="border-2 border-ink bg-neo-yellow px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-ink-on-brand shadow-neo-sm hover:-translate-y-0.5 transition-transform active:translate-y-0 active:shadow-none"
        >
          Create Group
        </button>
      </section>

      {error && <div className="border-2 border-ink bg-danger/10 p-4 text-sm font-bold uppercase text-danger">{error}</div>}

      {/* Groups Grid */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => {
          const groupSpend = expenses
            .filter((expense) => expense.groupId === group.id)
            .reduce((sum, expense) => sum + expense.amount, 0);

          const isSelected = selectedGroupId === group.id;

          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroupId(group.id)}
              className={`group relative overflow-hidden border-2 border-ink p-5 text-left transition-all duration-100 shadow-neo-md hover:-translate-y-0.5
                ${isSelected ? "bg-neo-yellow text-ink-on-brand" : "bg-raised text-ink"}
              `}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${isSelected ? "text-ink-on-brand/70" : "text-ink/50"}`}>
                    Active group
                  </p>
                  <h2 className="mt-1 text-xl font-black uppercase tracking-tight">{group.name}</h2>
                </div>
                <div className="flex -space-x-2">
                  {group.members.slice(0, 4).map((member) => (
                    <span
                      key={member}
                      className={`inline-flex h-8 w-8 items-center justify-center border-2 text-[10px] font-black uppercase
                        ${isSelected ? "border-ink bg-raised text-ink" : "border-ink bg-neo-sage text-ink"}
                      `}
                    >
                      {getInitials(member)}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className={isSelected ? "text-ink-on-brand/70 font-bold uppercase text-[10px]" : "text-ink/50 font-bold uppercase text-[10px]"}>Total spend</p>
                  <p className="mt-0.5 font-black">{formatCurrency(groupSpend)}</p>
                </div>
                <div>
                  <p className={isSelected ? "text-ink-on-brand/70 font-bold uppercase text-[10px]" : "text-ink/50 font-bold uppercase text-[10px]"}>Members</p>
                  <p className="mt-0.5 font-black">{group.members.length}</p>
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Content Area */}
      {selectedGroup && (
        <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="border-2 border-ink bg-raised p-5 shadow-neo-md">
            <div className="mb-4">
              <h2 className="text-xl font-black uppercase tracking-tight text-ink">
                {selectedGroup.name}
              </h2>
              <p className="text-[10px] font-bold uppercase text-ink/50">Bills and transactions inside this group.</p>
            </div>
            <ExpenseList expenses={groupExpenses} isLoading={isLoading} compact />
          </div>

          <div className="border-2 border-ink bg-raised p-5 shadow-neo-md">
            <h2 className="text-xl font-black uppercase tracking-tight text-ink">Snapshot</h2>
            <div className="mt-5 space-y-4">
              <div className="border-2 border-ink bg-canvas p-4">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-ink/50">Members</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedGroup.members.map((member) => (
                    <span key={member} className="border-2 border-ink bg-raised px-2 py-1 text-[10px] font-black uppercase text-ink">
                      {member}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-2 border-ink bg-canvas p-4">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-ink/50">Unsettled</p>
                <p className="mt-1 text-2xl font-black uppercase tracking-tight text-ink">
                  {formatCurrency(settlements?.totalUnsettled ?? 0)}
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await fetch(`/api/groups/${selectedGroup.id}`, { method: "DELETE" });
                  await loadData();
                }}
                className="w-full border-2 border-ink bg-danger px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-raised hover:text-danger transition-colors"
              >
                Delete Group
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Create Group Modal */}
      {showModal && settings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="w-full max-w-lg border-2 border-ink bg-raised p-6 shadow-neo-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black uppercase tracking-tight text-ink">Create Group</h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="flex h-8 w-8 items-center justify-center border-2 border-ink bg-raised text-ink hover:bg-neo-yellow"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="group-name" className="mb-1.5 block text-[10px] font-black text-ink uppercase tracking-wider">
                  Group Name
                </label>
                <input
                  id="group-name"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="w-full border-2 border-ink bg-canvas px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-ink/30 focus:border-neo-yellow focus:shadow-neo-sm"
                  placeholder="Weekend Trip"
                />
              </div>
              <div>
                <p className="mb-1.5 block text-[10px] font-black text-ink uppercase tracking-wider">Pick Members</p>
                <div className="flex flex-wrap gap-2">
                  {settings.members.map((member) => {
                    const active = selectedMembers.includes(member);
                    return (
                      <button
                        key={member}
                        type="button"
                        onClick={() =>
                          setSelectedMembers((cur) =>
                            active ? cur.filter((v) => v !== member) : [...cur, member],
                          )
                        }
                        className={`border-2 border-ink px-3.5 py-2 text-[10px] font-black uppercase transition-all ${
                          active
                            ? "bg-neo-yellow text-ink-on-brand shadow-neo-sm"
                            : "bg-canvas text-ink/70 hover:bg-raised"
                        }`}
                      >
                        {member}
                      </button>
                    );
                  })}
                </div>
              </div>
              <button
                type="button"
                onClick={async () => {
                  const res = await fetch("/api/groups", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name: groupName, members: selectedMembers }),
                  });
                  if (res.ok) {
                    setShowModal(false);
                    setGroupName("");
                    await loadData();
                  }
                }}
                className="w-full border-2 border-ink bg-neo-yellow px-5 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-ink-on-brand shadow-neo-sm transition-transform active:translate-y-0.5 active:shadow-none"
              >
                Create Group
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
