import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

type Update = { id: string; status: string; order: number };

export async function POST(req: NextRequest) {
  const data = await req.json();
  const updates: Update[] = Array.isArray(data.updates) ? data.updates : [];
  if (updates.length === 0) {
    return NextResponse.json({ ok: true });
  }

  const ids = updates.map((u) => u.id);
  const existing = await prisma.ticket.findMany({
    where: { id: { in: ids } },
    select: { id: true, status: true },
  });
  const prevStatus = new Map(existing.map((t) => [t.id, t.status]));

  await prisma.$transaction(
    updates.map((u) =>
      prisma.ticket.update({
        where: { id: u.id },
        data: { status: u.status, order: u.order },
      })
    )
  );

  const statusChanges = updates
    .filter((u) => prevStatus.get(u.id) && prevStatus.get(u.id) !== u.status)
    .map((u) => ({
      ticketId: u.id,
      action: "status_changed",
      field: "status",
      fromValue: prevStatus.get(u.id) ?? null,
      toValue: u.status,
    }));

  if (statusChanges.length > 0) {
    await prisma.activity.createMany({ data: statusChanges });
  }

  return NextResponse.json({ ok: true });
}
