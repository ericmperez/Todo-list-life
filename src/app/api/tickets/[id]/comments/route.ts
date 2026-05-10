import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const data = await req.json();
  const body = String(data.body ?? "").trim();
  if (!body) {
    return NextResponse.json({ error: "body is required" }, { status: 400 });
  }
  const comment = await prisma.comment.create({
    data: {
      ticketId: params.id,
      body,
      author: data.author ? String(data.author) : "You",
    },
  });
  await prisma.activity.create({
    data: {
      ticketId: params.id,
      action: "commented",
    },
  });
  return NextResponse.json(comment, { status: 201 });
}
