import { NextResponse } from "next/server";

import { deleteGroup } from "@/lib/store";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const deleted = deleteGroup(id);

    if (!deleted) {
      return NextResponse.json({ error: "Group not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "We could not delete that group right now." },
      { status: 500 },
    );
  }
}
