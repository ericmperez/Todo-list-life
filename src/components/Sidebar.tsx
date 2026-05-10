"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

type SidebarProject = {
  id: string;
  key: string;
  name: string;
  color: string;
};

export function Sidebar({ projects }: { projects: SidebarProject[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [keyInput, setKeyInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, key: keyInput }),
    });
    setSubmitting(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Failed to create project");
      return;
    }
    const project = await res.json();
    setName("");
    setKeyInput("");
    setCreating(false);
    router.refresh();
    router.push(`/projects/${project.id}`);
  }

  return (
    <aside className="w-64 shrink-0 bg-jira-sidebar text-jira-sidebarText flex flex-col">
      <Link
        href="/"
        className="px-4 h-14 flex items-center gap-2 border-b border-white/5 hover:bg-jira-sidebarActive transition"
      >
        <div className="w-7 h-7 rounded bg-jira-accent text-white flex items-center justify-center text-sm font-bold">
          T
        </div>
        <span className="font-semibold text-white">Todo-list-life</span>
      </Link>

      <nav className="px-2 py-3 text-sm">
        <Link
          href="/"
          className={`block px-3 py-2 rounded hover:bg-jira-sidebarActive ${
            pathname === "/" ? "bg-jira-sidebarActive text-white" : ""
          }`}
        >
          Your work
        </Link>
      </nav>

      <div className="px-3 pt-2 pb-1 text-xs uppercase tracking-wider text-jira-sidebarText/70 flex items-center justify-between">
        <span>Projects</span>
        <button
          type="button"
          onClick={() => setCreating((v) => !v)}
          className="text-jira-sidebarText/70 hover:text-white text-base leading-none"
          aria-label="New project"
        >
          +
        </button>
      </div>

      {creating && (
        <form onSubmit={handleCreate} className="px-3 pb-3 space-y-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Project name"
            className="w-full px-2 py-1.5 bg-jira-sidebarActive border border-white/10 rounded text-sm text-white placeholder-white/40 focus:outline-none focus:border-jira-accent"
            required
          />
          <input
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value.toUpperCase())}
            placeholder="KEY (2-10 chars)"
            className="w-full px-2 py-1.5 bg-jira-sidebarActive border border-white/10 rounded text-sm text-white placeholder-white/40 focus:outline-none focus:border-jira-accent font-mono"
            required
          />
          {error && <div className="text-xs text-red-400">{error}</div>}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-jira-accent hover:bg-jira-accentHover disabled:opacity-50 text-white text-sm py-1.5 rounded"
            >
              {submitting ? "..." : "Create"}
            </button>
            <button
              type="button"
              onClick={() => setCreating(false)}
              className="px-3 text-sm text-white/70 hover:text-white"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <ul className="flex-1 overflow-y-auto px-2 pb-4 space-y-0.5 scrollbar-thin">
        {projects.length === 0 && !creating && (
          <li className="px-3 py-2 text-xs text-jira-sidebarText/60">
            No projects yet.
          </li>
        )}
        {projects.map((project) => {
          const active = pathname === `/projects/${project.id}`;
          return (
            <li key={project.id}>
              <Link
                href={`/projects/${project.id}`}
                className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm hover:bg-jira-sidebarActive transition ${
                  active ? "bg-jira-sidebarActive text-white" : ""
                }`}
              >
                <span
                  className="w-5 h-5 rounded text-[10px] flex items-center justify-center font-bold text-white shrink-0"
                  style={{ background: project.color }}
                >
                  {project.key.slice(0, 2)}
                </span>
                <span className="truncate">{project.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="px-4 py-3 border-t border-white/5 text-xs text-jira-sidebarText/50">
        Built with Next.js
      </div>
    </aside>
  );
}
