export const EXPENSE_CATEGORIES = [
  "Food",
  "Transport",
  "Groceries",
  "Entertainment",
  "Other",
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export interface Expense {
  id: string;
  name: string;
  amount: number;
  paidBy: string;
  splitWith: string[];
  category: ExpenseCategory;
  date: string;
  description?: string;
  groupId?: string | null;
}

export interface Group {
  id: string;
  name: string;
  members: string[];
  createdAt: string;
}

export interface Settlement {
  from: string;
  to: string;
  amount: number;
}

export interface SettlementSummary {
  settlements: Settlement[];
  totalPooled: number;
  totalUnsettled: number;
  activeGroups: number;
  balances: Record<string, number>;
}

export interface InsightSummary {
  topPayer: {
    name: string;
    amount: number;
  };
  categoryBreakdown: Record<string, number>;
  memberBreakdown: Record<string, number>;
  fairShareBreakdown: Record<
    string,
    {
      contributed: number;
      fairShare: number;
      delta: number;
    }
  >;
  settlementsNeeded: number;
  monthlyCategoryBreakdown: Record<string, number>;
}

export interface SettingsPayload {
  members: string[];
  profileName: string;
  currency: "INR";
}
