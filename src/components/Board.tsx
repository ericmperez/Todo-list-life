"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { STATUSES, statusLabel } from "@/lib/constants";
import type { ProjectWithTickets, Ticket } from "@/types";
import { Column } from "./Column";
import { TicketCard } from "./TicketCard";
import { TicketModal } from "./TicketModal";
import { NewTicketModal } from "./NewTicketModal";

export function Board({ project }: { project: ProjectWithTickets }) {
  const router = useRouter();
  const [tickets, setTickets] = useState<Ticket[]>(project.tickets);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [openTicketId, setOpenTicketId] = useState<string | null>(null);
  const [creatingStatus, setCreatingStatus] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } })
  );

  const assignees = useMemo(() => {
    const set = new Set<string>();
    tickets.forEach((t) => {
      if (t.assignee) set.add(t.assignee);
    });
    return Array.from(set).sort();
  }, [tickets]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tickets.filter((t) => {
      if (assigneeFilter && t.assignee !== assigneeFilter) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        `${project.key}-${t.number}`.toLowerCase().includes(q) ||
        (t.description ?? "").toLowerCase().includes(q)
      );
    });
  }, [tickets, query, assigneeFilter, project.key]);

  const byStatus = useMemo(() => {
    const map: Record<string, Ticket[]> = {};
    for (const s of STATUSES) map[s.id] = [];
    for (const t of filtered) {
      (map[t.status] ?? (map[t.status] = [])).push(t);
    }
    for (const key of Object.keys(map)) {
      map[key].sort((a, b) => a.order - b.order);
    }
    return map;
  }, [filtered]);

  const activeTicket = activeId
    ? tickets.find((t) => t.id === activeId) ?? null
    : null;

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id));
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;

    const activeTicket = tickets.find((t) => t.id === active.id);
    if (!activeTicket) return;

    let targetStatus: string;
    let overIndex: number;
    const overId = String(over.id);

    if (overId.startsWith("column:")) {
      targetStatus = overId.slice("column:".length);
      overIndex = byStatus[targetStatus]?.length ?? 0;
    } else {
      const overTicket = tickets.find((t) => t.id === overId);
      if (!overTicket) return;
      targetStatus = overTicket.status;
      const column = (byStatus[targetStatus] ?? []).filter(
        (t) => t.id !== activeTicket.id
      );
      overIndex = column.findIndex((t) => t.id === overTicket.id);
      if (overIndex < 0) overIndex = column.length;
    }

    const sourceColumn = (byStatus[activeTicket.status] ?? []).filter(
      (t) => t.id !== activeTicket.id
    );
    const targetColumn =
      activeTicket.status === targetStatus
        ? sourceColumn
        : (byStatus[targetStatus] ?? []).filter((t) => t.id !== activeTicket.id);

    const inserted = [...targetColumn];
    inserted.splice(overIndex, 0, { ...activeTicket, status: targetStatus });

    const newTickets = tickets.map((t) => {
      if (t.id === activeTicket.id) {
        const newOrder = inserted.findIndex((x) => x.id === t.id);
        return { ...t, status: targetStatus, order: newOrder };
      }
      if (t.status === targetStatus && t.id !== activeTicket.id) {
        const newOrder = inserted.findIndex((x) => x.id === t.id);
        if (newOrder >= 0) return { ...t, order: newOrder };
      }
      if (t.status === activeTicket.status && activeTicket.status !== targetStatus) {
        const newOrder = sourceColumn.findIndex((x) => x.id === t.id);
        if (newOrder >= 0) return { ...t, order: newOrder };
      }
      return t;
    });

    setTickets(newTickets);

    const updates = inserted.map((t, idx) => ({
      id: t.id,
      status: targetStatus,
      order: idx,
    }));
    if (activeTicket.status !== targetStatus) {
      sourceColumn.forEach((t, idx) =>
        updates.push({ id: t.id, status: activeTicket.status, order: idx })
      );
    }

    await fetch("/api/tickets/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ updates }),
    });
  }

  function handleTicketUpdated(updated: Ticket) {
    setTickets((prev) =>
      prev.map((t) => (t.id === updated.id ? { ...t, ...updated } : t))
    );
  }

  function handleTicketDeleted(id: string) {
    setTickets((prev) => prev.filter((t) => t.id !== id));
    setOpenTicketId(null);
  }

  function handleTicketCreated(created: Ticket) {
    setTickets((prev) => [...prev, created]);
    setCreatingStatus(null);
  }

  return (
    <div className="h-full flex flex-col">
      <header className="px-8 pt-6 pb-3 border-b border-jira-border bg-white">
        <div className="text-xs text-jira-subtle mb-1">
          Projects / {project.name}
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">{project.name} board</h1>
            {project.description && (
              <p className="text-sm text-jira-subtle mt-0.5">
                {project.description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setCreatingStatus("todo")}
            className="bg-jira-accent hover:bg-jira-accentHover text-white text-sm font-medium px-3 py-1.5 rounded"
          >
            + Create ticket
          </button>
        </div>

        <div className="mt-4 flex items-center gap-3 text-sm">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tickets..."
            className="w-64 px-3 py-1.5 border border-jira-border rounded focus:outline-none focus:border-jira-accent"
          />
          <select
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
            className="px-3 py-1.5 border border-jira-border rounded focus:outline-none focus:border-jira-accent bg-white"
          >
            <option value="">All assignees</option>
            {assignees.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          <div className="ml-auto text-xs text-jira-subtle">
            {filtered.length} of {tickets.length} tickets
          </div>
        </div>
      </header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 overflow-x-auto overflow-y-hidden px-8 py-6 scrollbar-thin">
          <div className="flex gap-4 h-full pb-2">
            {STATUSES.map((status) => (
              <Column
                key={status.id}
                id={status.id}
                label={status.label}
                tickets={byStatus[status.id] ?? []}
                projectKey={project.key}
                onOpenTicket={setOpenTicketId}
                onCreate={() => setCreatingStatus(status.id)}
              />
            ))}
          </div>
        </div>

        <DragOverlay>
          {activeTicket && (
            <div className="w-72">
              <TicketCard
                ticket={activeTicket}
                projectKey={project.key}
                onOpen={() => {}}
              />
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {openTicketId && (
        <TicketModal
          ticketId={openTicketId}
          onClose={() => setOpenTicketId(null)}
          onUpdated={handleTicketUpdated}
          onDeleted={handleTicketDeleted}
        />
      )}

      {creatingStatus && (
        <NewTicketModal
          projectId={project.id}
          projectKey={project.key}
          defaultStatus={creatingStatus}
          onClose={() => setCreatingStatus(null)}
          onCreated={handleTicketCreated}
        />
      )}
    </div>
  );
}
