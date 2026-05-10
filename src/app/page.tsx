import Link from "next/link";
import { prisma } from "@/lib/db";
import { statusLabel } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function Home() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "asc" },
    include: {
      _count: { select: { tickets: true } },
      tickets: {
        orderBy: { updatedAt: "desc" },
        take: 3,
        select: {
          id: true,
          number: true,
          title: true,
          status: true,
        },
      },
    },
  });

  const totalTickets = projects.reduce((sum, p) => sum + p._count.tickets, 0);

  return (
    <div className="h-full overflow-y-auto">
      <div className="px-10 py-8 max-w-6xl">
        <div className="mb-8">
          <div className="text-xs text-jira-subtle mb-1">Overview</div>
          <h1 className="text-2xl font-semibold">Your work</h1>
          <p className="text-sm text-jira-subtle mt-1">
            {projects.length} project{projects.length === 1 ? "" : "s"} ·{" "}
            {totalTickets} ticket{totalTickets === 1 ? "" : "s"}
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="bg-white border border-jira-border rounded-md p-10 text-center">
            <h2 className="text-lg font-semibold mb-2">No projects yet</h2>
            <p className="text-sm text-jira-subtle">
              Create your first project from the sidebar to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="bg-white border border-jira-border rounded-md p-5 hover:border-jira-accent hover:shadow-card transition group"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span
                    className="w-9 h-9 rounded text-xs flex items-center justify-center font-bold text-white shrink-0"
                    style={{ background: project.color }}
                  >
                    {project.key.slice(0, 2)}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold truncate group-hover:text-jira-accent">
                      {project.name}
                    </div>
                    <div className="text-xs text-jira-subtle font-mono">
                      {project.key}
                    </div>
                  </div>
                  <div className="text-xs text-jira-subtle">
                    {project._count.tickets} ticket
                    {project._count.tickets === 1 ? "" : "s"}
                  </div>
                </div>
                {project.description && (
                  <p className="text-sm text-jira-subtle mb-3 line-clamp-2">
                    {project.description}
                  </p>
                )}
                {project.tickets.length > 0 && (
                  <ul className="space-y-1.5 mt-3 pt-3 border-t border-jira-border">
                    {project.tickets.map((t) => (
                      <li
                        key={t.id}
                        className="flex items-center gap-2 text-xs text-jira-subtle"
                      >
                        <span className="font-mono shrink-0">
                          {project.key}-{t.number}
                        </span>
                        <span className="truncate flex-1">{t.title}</span>
                        <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] bg-jira-bg border border-jira-border">
                          {statusLabel(t.status)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
