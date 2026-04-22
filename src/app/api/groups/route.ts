import { NextResponse } from "next/server";

import { addGroup, getGroups, getMembers } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getGroups());
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const members = Array.isArray(body.members)
      ? body.members.filter((value: unknown): value is string => typeof value === "string")
      : [];
    const validMembers = getMembers();

    if (!name || members.length < 2) {
      return NextResponse.json(
        { error: "Groups need a name and at least two members." },
        { status: 400 },
      );
    }

    if (members.some((member: string) => !validMembers.includes(member))) {
      return NextResponse.json(
        { error: "One or more selected members are invalid." },
        { status: 400 },
      );
    }

    const group = addGroup({ name, members });
    return NextResponse.json(group, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "We could not create that group right now." },
      { status: 500 },
    );
  }
}
