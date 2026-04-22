import { ExpenseCategory } from "@/types";

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function getRelativeDateLabel(date: string) {
  const target = new Date(date);
  const now = new Date();
  const midnightTarget = new Date(
    target.getFullYear(),
    target.getMonth(),
    target.getDate(),
  );
  const midnightNow = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round(
    (midnightNow.getTime() - midnightTarget.getTime()) / 86_400_000,
  );

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays > 1 && diffDays < 7) {
    return new Intl.DateTimeFormat("en-IN", { weekday: "long" }).format(target);
  }

  return formatDate(date);
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function getCategoryIcon(category: ExpenseCategory) {
  const iconMap: Record<ExpenseCategory, string> = {
    Food: "restaurant",
    Transport: "local_taxi",
    Groceries: "shopping_cart",
    Entertainment: "theaters",
    Other: "receipt",
  };

  return iconMap[category];
}
