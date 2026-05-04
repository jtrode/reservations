import { NextResponse } from "next/server";
import { getHealthPayload } from "@/domain";

export function GET() {
  return NextResponse.json(getHealthPayload());
}
