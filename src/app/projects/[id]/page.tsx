import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { Board } from "@/components/Board";

export const dynamic = "force-dynamic";

export default async function ProjectPage({
  params,
}: {
  params: { id: string };
}) {
  const project = await prisma.project.findUnique({
    where: { id: params.id },
    include: {
      tickets: {
        orderBy: [{ order: "asc" }, { createdAt: "asc" }],
      },
    },
  });

  if (!project) notFound();

  return <Board project={project} />;
}
