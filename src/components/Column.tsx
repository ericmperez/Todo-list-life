"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Ticket } from "@/types";
import { TicketCard } from "./TicketCard";

type Props = {
  id: string;
  label: string;
  tickets: Ticket[];
  projectKey: string;
  onOpenTicket: (id: string) => void;
  onCreate: () => void;
};

export function Column({
  id,
  label,
  tickets,
  projectKey,
  onOpenTicket,
  onCreate,
}: Props) {
  const { setNodeRef, isOver } = useDroppable({
    id: `column:${id}`,
    data: { type: "column", status: id },
  });

  return (
    <div className="w-72 shrink-0 flex flex-col bg-[#F4F5F7] rounded-md">
      <div className="px-3 pt-3 pb-2 flex items-center justify-between">
        <div className="text-xs font-semibold uppercase tracking-wider text-jira-subtle">
          {label}{" "}
          <span className="ml-1 text-jira-subtle/70 normal-case">
            {tickets.length}
          </span>
        </div>
      </div>
      <div
        ref={setNodeRef}
        className={`flex-1 min-h-[100px] px-2 pb-2 space-y-2 overflow-y-auto scrollbar-thin transition-colors rounded-b-md ${
          isOver ? "bg-[#E9ECEF]" : ""
        }`}
      >
        <SortableContext
          items={tickets.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              projectKey={projectKey}
              onOpen={onOpenTicket}
            />
          ))}
        </SortableContext>
        <button
          type="button"
          onClick={onCreate}
          className="w-full text-left text-sm text-jira-subtle hover:bg-white/70 rounded px-2 py-1.5 transition"
        >
          + Create
        </button>
      </div>
    </div>
  );
}
