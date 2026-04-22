import "server-only";

import {
  EXPENSE_CATEGORIES,
  Expense,
  ExpenseCategory,
  Group,
  InsightSummary,
  SettingsPayload,
  Settlement,
  SettlementSummary,
} from "@/types";

type StoreState = {
  expenses: Expense[];
  groups: Group[];
  members: string[];
  profileName: string;
};

const DEFAULT_MEMBERS = ["Amit", "Priya", "Rahul", "Sneha"];

const initialGroups: Group[] = [
  {
    id: "goa-trip",
    name: "Goa Trip",
    members: DEFAULT_MEMBERS,
    createdAt: new Date("2026-03-01T10:00:00.000Z").toISOString(),
  },
  {
    id: "flat-mates",
    name: "Flat Mates",
    members: DEFAULT_MEMBERS,
    createdAt: new Date("2026-02-10T10:00:00.000Z").toISOString(),
  },
  {
    id: "office-lunch",
    name: "Office Lunch",
    members: ["Amit", "Priya", "Rahul"],
    createdAt: new Date("2026-04-02T10:00:00.000Z").toISOString(),
  },
];

const initialExpenses: Expense[] = [
  {
    id: "expense-1",
    name: "Dinner at Taj",
    amount: 4500,
    paidBy: "Amit",
    splitWith: DEFAULT_MEMBERS,
    category: "Food",
    date: new Date("2026-04-16T18:30:00.000Z").toISOString(),
    description: "Celebration dinner after the pitch round.",
    groupId: "goa-trip",
  },
  {
    id: "expense-2",
    name: "Uber to Airport",
    amount: 1200,
    paidBy: "Rahul",
    splitWith: DEFAULT_MEMBERS,
    category: "Transport",
    date: new Date("2026-04-18T09:15:00.000Z").toISOString(),
    description: "Early morning cab for everyone.",
    groupId: "goa-trip",
  },
  {
    id: "expense-3",
    name: "Groceries at Reliance Fresh",
    amount: 3850,
    paidBy: "Priya",
    splitWith: DEFAULT_MEMBERS,
    category: "Groceries",
    date: new Date("2026-04-14T17:20:00.000Z").toISOString(),
    description: "Weekly household restock.",
    groupId: "flat-mates",
  },
  {
    id: "expense-4",
    name: "Movie Tickets - PVR",
    amount: 1800,
    paidBy: "Sneha",
    splitWith: DEFAULT_MEMBERS,
    category: "Entertainment",
    date: new Date("2026-04-11T20:10:00.000Z").toISOString(),
    description: "Friday movie plan.",
    groupId: "flat-mates",
  },
  {
    id: "expense-5",
    name: "Swiggy Order",
    amount: 950,
    paidBy: "Amit",
    splitWith: ["Amit", "Priya", "Rahul"],
    category: "Food",
    date: new Date("2026-04-19T13:05:00.000Z").toISOString(),
    description: "Team lunch during sprint planning.",
    groupId: "office-lunch",
  },
];

function createInitialStore(): StoreState {
  return {
    expenses: initialExpenses,
    groups: initialGroups,
    members: DEFAULT_MEMBERS,
    profileName: "Amit",
  };
}

declare global {
  var splitSmartStore: StoreState | undefined;
}

function getStore(): StoreState {
  if (!globalThis.splitSmartStore) {
    globalThis.splitSmartStore = createInitialStore();
  }

  return globalThis.splitSmartStore;
}

export function getExpenses() {
  return [...getStore().expenses].sort(
    (left, right) => new Date(right.date).getTime() - new Date(left.date).getTime(),
  );
}

export function addExpense(input: {
  name: string;
  amount: number;
  paidBy: string;
  splitWith: string[];
  category: ExpenseCategory;
  description?: string;
  groupId?: string | null;
}) {
  const nextExpense: Expense = {
    id: `expense-${Date.now()}`,
    name: input.name,
    amount: input.amount,
    paidBy: input.paidBy,
    splitWith: input.splitWith,
    category: input.category,
    description: input.description?.trim() || undefined,
    groupId: input.groupId ?? null,
    date: new Date().toISOString(),
  };

  getStore().expenses = [nextExpense, ...getStore().expenses];
  return nextExpense;
}

export function deleteExpense(id: string) {
  const before = getStore().expenses.length;
  getStore().expenses = getStore().expenses.filter((expense) => expense.id !== id);
  return before !== getStore().expenses.length;
}

export function getGroups() {
  return [...getStore().groups];
}

export function addGroup(input: { name: string; members: string[] }) {
  const nextGroup: Group = {
    id: input.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: input.name.trim(),
    members: input.members,
    createdAt: new Date().toISOString(),
  };

  getStore().groups = [nextGroup, ...getStore().groups];
  return nextGroup;
}

export function deleteGroup(id: string) {
  const before = getStore().groups.length;
  getStore().groups = getStore().groups.filter((group) => group.id !== id);
  getStore().expenses = getStore().expenses.map((expense) =>
    expense.groupId === id ? { ...expense, groupId: null } : expense,
  );
  return before !== getStore().groups.length;
}

export function getSettings(): SettingsPayload {
  const store = getStore();

  return {
    members: [...store.members],
    profileName: store.profileName,
    currency: "INR",
  };
}

export function addMember(name: string) {
  const trimmed = name.trim();
  const store = getStore();

  if (!trimmed || store.members.includes(trimmed)) {
    return false;
  }

  store.members = [...store.members, trimmed];
  return true;
}

export function removeMember(name: string) {
  const store = getStore();

  if (store.members.length <= 1 || !store.members.includes(name)) {
    return false;
  }

  store.members = store.members.filter((member) => member !== name);
  store.groups = store.groups.map((group) => ({
    ...group,
    members: group.members.filter((member) => member !== name),
  }));
  store.expenses = store.expenses.map((expense) => ({
    ...expense,
    splitWith: expense.splitWith.filter((member) => member !== name),
  }));

  if (store.profileName === name) {
    store.profileName = store.members[0] ?? "Amit";
  }

  return true;
}

export function updateProfileName(name: string) {
  const trimmed = name.trim();
  const store = getStore();

  if (!trimmed || !store.members.includes(trimmed)) {
    return false;
  }

  store.profileName = trimmed;
  return true;
}

export function clearAllData() {
  globalThis.splitSmartStore = createInitialStore();
  return getSettings();
}

function getAllMembersFromStore() {
  const store = getStore();
  const unique = new Set<string>(store.members);

  for (const expense of store.expenses) {
    unique.add(expense.paidBy);
    expense.splitWith.forEach((member) => unique.add(member));
  }

  return [...unique];
}

export function computeSettlements(expensesInput = getExpenses()): SettlementSummary {
  const balances = Object.fromEntries(
    getAllMembersFromStore().map((member) => [member, 0]),
  ) as Record<string, number>;

  for (const expense of expensesInput) {
    const participants = expense.splitWith.length || 1;
    const share = expense.amount / participants;
    balances[expense.paidBy] = (balances[expense.paidBy] ?? 0) + expense.amount;

    for (const member of expense.splitWith) {
      balances[member] = (balances[member] ?? 0) - share;
    }
  }

  const debtors = Object.entries(balances)
    .filter(([, amount]) => amount < -0.01)
    .map(([name, amount]) => ({ name, amount: Math.abs(amount) }))
    .sort((left, right) => right.amount - left.amount);

  const creditors = Object.entries(balances)
    .filter(([, amount]) => amount > 0.01)
    .map(([name, amount]) => ({ name, amount }))
    .sort((left, right) => right.amount - left.amount);

  const settlements: Settlement[] = [];
  let debtorIndex = 0;
  let creditorIndex = 0;

  while (debtorIndex < debtors.length && creditorIndex < creditors.length) {
    const debtor = debtors[debtorIndex];
    const creditor = creditors[creditorIndex];
    const settledAmount = Math.min(debtor.amount, creditor.amount);

    if (settledAmount > 0.01) {
      settlements.push({
        from: debtor.name,
        to: creditor.name,
        amount: Number(settledAmount.toFixed(2)),
      });
    }

    debtor.amount -= settledAmount;
    creditor.amount -= settledAmount;

    if (debtor.amount <= 0.01) debtorIndex += 1;
    if (creditor.amount <= 0.01) creditorIndex += 1;
  }

  return {
    settlements,
    totalPooled: expensesInput.reduce((sum, expense) => sum + expense.amount, 0),
    totalUnsettled: settlements.reduce((sum, settlement) => sum + settlement.amount, 0),
    activeGroups: getStore().groups.length,
    balances: Object.fromEntries(
      Object.entries(balances).map(([name, amount]) => [name, Number(amount.toFixed(2))]),
    ),
  };
}

export function computeInsights(): InsightSummary {
  const expenses = getExpenses();
  const settlements = computeSettlements(expenses);
  const memberBreakdown: Record<string, number> = {};
  const categoryBreakdown: Record<string, number> = {};
  const monthlyCategoryBreakdown: Record<string, number> = {};

  for (const member of getAllMembersFromStore()) {
    memberBreakdown[member] = 0;
  }

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  for (const expense of expenses) {
    memberBreakdown[expense.paidBy] = (memberBreakdown[expense.paidBy] ?? 0) + expense.amount;
    categoryBreakdown[expense.category] =
      (categoryBreakdown[expense.category] ?? 0) + expense.amount;

    const expenseDate = new Date(expense.date);
    if (
      expenseDate.getMonth() === currentMonth &&
      expenseDate.getFullYear() === currentYear
    ) {
      monthlyCategoryBreakdown[expense.category] =
        (monthlyCategoryBreakdown[expense.category] ?? 0) + expense.amount;
    }
  }

  const fairShareBreakdown = Object.fromEntries(
    Object.entries(settlements.balances).map(([name, delta]) => [
      name,
      {
        contributed: Number((memberBreakdown[name] ?? 0).toFixed(2)),
        fairShare: Number(((memberBreakdown[name] ?? 0) - delta).toFixed(2)),
        delta,
      },
    ]),
  );

  const topPayerEntry =
    Object.entries(memberBreakdown).sort((left, right) => right[1] - left[1])[0] ??
    ["Nobody", 0];

  return {
    topPayer: {
      name: topPayerEntry[0],
      amount: Number(topPayerEntry[1].toFixed(2)),
    },
    categoryBreakdown,
    memberBreakdown,
    fairShareBreakdown,
    settlementsNeeded: settlements.settlements.length,
    monthlyCategoryBreakdown,
  };
}

export function isValidCategory(value: string): value is ExpenseCategory {
  return EXPENSE_CATEGORIES.includes(value as ExpenseCategory);
}

export function getMembers() {
  return [...getStore().members];
}
