import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "signups.json");

async function readSignups(): Promise<Record<string, unknown>[]> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { kind, name, email, channel, org, role } = body;

  if (!kind || !name || !email) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  const entry = {
    kind,
    name,
    email,
    ...(channel && { channel }),
    ...(org && { org }),
    ...(role && { role }),
    signedUpAt: new Date().toISOString(),
  };

  const signups = await readSignups();
  signups.push(entry);
  await fs.writeFile(DB_PATH, JSON.stringify(signups, null, 2));

  return Response.json({ ok: true });
}

export async function GET() {
  const signups = await readSignups();
  return Response.json(signups);
}
