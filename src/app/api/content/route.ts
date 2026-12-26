import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET() {
  const candidates = [
    path.join(process.cwd(), "..", "src", "data", "cms-store.json"),
    path.join(process.cwd(), "src", "data", "cms-store.json"),
  ];

  for (const filePath of candidates) {
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      return NextResponse.json({ ok: true, source: "shared-cms", content: parsed });
    } catch {
      // Try next path
    }
  }

  return NextResponse.json({ ok: true, source: "default", content: null });
}
