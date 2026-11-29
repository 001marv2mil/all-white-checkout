import { NextResponse } from "next/server";
import { getAvailability, getRecentSales } from "@/lib/skylounge-ticketing";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // The sales feed is decoration: if it fails, stock counts still load.
    const [availability, recent] = await Promise.all([getAvailability(), getRecentSales().catch(() => [])]);
    return NextResponse.json({ tiers: availability, recent }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Availability unavailable." }, { status: 503 });
  }
}
