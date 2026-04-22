import { NextResponse } from "next/server";

import { clearAllData } from "@/lib/store";

export async function POST() {
  return NextResponse.json(clearAllData());
}
