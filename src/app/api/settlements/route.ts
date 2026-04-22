import { NextResponse } from "next/server";
import { computeSettlements } from "@/lib/store";

export async function GET() {
  return NextResponse.json(computeSettlements());
}
