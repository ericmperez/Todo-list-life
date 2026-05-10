import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

const TRACKED_FIELDS = [
  "title",
  "description",
  "status",
  "priority",
  "type",
  "assignee",
] as const;

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const ticket = await prisma.ticket.findUnique({
    where: { id: params.id },
    include: {
      project: true,
      comments: { orderBy: { createdAt: "asc" } },
      activities: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!ticket) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(ticket);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const data = await req.json();
  const existing = await prisma.ticket.findUnique({ where: { id: params.id } });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const updates: Record<string, unknown> = {};
  for (const key of TRACKED_FIELDS) {
    if (key in data) {
      const value = data[key];
      updates[key] = value === "" ? null : value;
    }
  }
  if ("order" in data) updates.order = Number(data.order);

  const ticket = await prisma.ticket.update({
    where: { id: params.id },
    data: updates,
  });

  const activities = TRACKED_FIELDS.filter(
    (field) =>
      field in updates &&
      (existing as Record<string, unknown>)[field] !== updates[field]
  ).map((field) => ({
    ticketId: ticket.id,
    action: field === "status" ? "status_changed" : "updated",
    field,
    fromValue: ((existing as Record<string, unknown>)[field] ?? null) as
      | string
      | null,
    toValue: (updates[field] ?? null) as string | null,
  }));

  if (activities.length > 0) {
    await prisma.activity.createMany({ data: activities });
  }

  return NextResponse.json(ticket);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  await prisma.ticket.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
