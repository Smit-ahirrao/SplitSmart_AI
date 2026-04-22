import { NextResponse } from "next/server";

import { computeInsights } from "@/lib/store";

export async function GET() {
  return NextResponse.json(computeInsights());
}
