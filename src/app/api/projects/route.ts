import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "asc" },
    include: { _count: { select: { tickets: true } } },
  });
  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  const data = await req.json();
  const name = String(data.name ?? "").trim();
  const key = String(data.key ?? "")
    .trim()
    .toUpperCase();
  const description = data.description ? String(data.description) : null;
  const color = data.color ? String(data.color) : "#0052CC";

  if (!name || !key) {
    return NextResponse.json(
      { error: "name and key are required" },
      { status: 400 }
    );
  }
  if (!/^[A-Z][A-Z0-9]{1,9}$/.test(key)) {
    return NextResponse.json(
      { error: "key must be 2-10 uppercase letters/numbers, starting with a letter" },
      { status: 400 }
    );
  }

  const existing = await prisma.project.findUnique({ where: { key } });
  if (existing) {
    return NextResponse.json(
      { error: `Project key "${key}" already exists` },
      { status: 409 }
    );
  }

  const project = await prisma.project.create({
    data: { name, key, description, color },
  });
  return NextResponse.json(project, { status: 201 });
}
