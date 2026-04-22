import { NextResponse } from "next/server";

import { addExpense, getExpenses, getGroups, getMembers, isValidCategory } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getExpenses());
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const amount = Number(body.amount);
    const paidBy = typeof body.paidBy === "string" ? body.paidBy.trim() : "";
    const splitWith = Array.isArray(body.splitWith)
      ? body.splitWith.filter((value: unknown): value is string => typeof value === "string")
      : [];
    const category = typeof body.category === "string" ? body.category : "";
    const groupId =
      typeof body.groupId === "string" && body.groupId.trim() ? body.groupId.trim() : null;
    const description =
      typeof body.description === "string" ? body.description.trim() : undefined;

    const members = getMembers();
    const groups = getGroups();

    if (!name || !Number.isFinite(amount) || amount <= 0 || !paidBy) {
      return NextResponse.json(
        { error: "Please provide a bill name, amount, and payer." },
        { status: 400 },
      );
    }

    if (!members.includes(paidBy)) {
      return NextResponse.json(
        { error: "The selected payer is not part of your members list." },
        { status: 400 },
      );
    }

    if (!isValidCategory(category)) {
      return NextResponse.json(
        { error: "Please choose a valid category." },
        { status: 400 },
      );
    }

    if (
      !splitWith.length ||
      splitWith.some((member: string) => !members.includes(member))
    ) {
      return NextResponse.json(
        { error: "Pick at least one valid member to split this bill with." },
        { status: 400 },
      );
    }

    if (groupId && !groups.some((group) => group.id === groupId)) {
      return NextResponse.json(
        { error: "The selected group no longer exists." },
        { status: 400 },
      );
    }

    const expense = addExpense({
      name,
      amount,
      paidBy,
      splitWith,
      category,
      description,
      groupId,
    });

    return NextResponse.json(expense, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "We could not save that expense right now." },
      { status: 500 },
    );
  }
}
