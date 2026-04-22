import { NextResponse } from "next/server";

import {
  addMember,
  getSettings,
  removeMember,
  updateProfileName,
} from "@/lib/store";

export async function GET() {
  return NextResponse.json(getSettings());
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const action = typeof body.action === "string" ? body.action : "";
    const value = typeof body.value === "string" ? body.value.trim() : "";

    if (!value) {
      return NextResponse.json({ error: "A value is required." }, { status: 400 });
    }

    if (action === "add-member") {
      const added = addMember(value);
      return added
        ? NextResponse.json(getSettings())
        : NextResponse.json({ error: "Member already exists." }, { status: 400 });
    }

    if (action === "remove-member") {
      const removed = removeMember(value);
      return removed
        ? NextResponse.json(getSettings())
        : NextResponse.json(
            { error: "That member could not be removed." },
            { status: 400 },
          );
    }

    if (action === "profile-name") {
      const updated = updateProfileName(value);
      return updated
        ? NextResponse.json(getSettings())
        : NextResponse.json(
            { error: "Profile name must match a member." },
            { status: 400 },
          );
    }

    return NextResponse.json({ error: "Unknown settings action." }, { status: 400 });
  } catch {
    return NextResponse.json(
      { error: "We could not update settings right now." },
      { status: 500 },
    );
  }
}
