import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  const data = await req.json();
  const projectId = String(data.projectId ?? "");
  const title = String(data.title ?? "").trim();

  if (!projectId || !title) {
    return NextResponse.json(
      { error: "projectId and title are required" },
      { status: 400 }
    );
  }

  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const last = await prisma.ticket.findFirst({
    where: { projectId },
    orderBy: { number: "desc" },
    select: { number: true },
  });
  const nextNumber = (last?.number ?? 0) + 1;

  const status = String(data.status ?? "todo");
  const lastInColumn = await prisma.ticket.findFirst({
    where: { projectId, status },
    orderBy: { order: "desc" },
    select: { order: true },
  });

  const ticket = await prisma.ticket.create({
    data: {
      projectId,
      number: nextNumber,
      title,
      description: data.description ? String(data.description) : null,
      status,
      priority: String(data.priority ?? "medium"),
      type: String(data.type ?? "task"),
      assignee: data.assignee ? String(data.assignee) : null,
      reporter: data.reporter ? String(data.reporter) : "You",
      order: (lastInColumn?.order ?? -1) + 1,
    },
  });

  await prisma.activity.create({
    data: {
      ticketId: ticket.id,
      action: "created",
    },
  });

  return NextResponse.json(ticket, { status: 201 });
}
