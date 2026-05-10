"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Ticket } from "@/types";
import { Avatar } from "./Avatar";
import { PriorityIcon, TypeIcon } from "./Badges";

type Props = {
  ticket: Ticket;
  projectKey: string;
  onOpen: (id: string) => void;
};

export function TicketCard({ ticket, projectKey, onOpen }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: ticket.id, data: { type: "ticket", ticket } });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={(e) => {
        if (e.defaultPrevented) return;
        onOpen(ticket.id);
      }}
      className="bg-white rounded shadow-card border border-transparent hover:border-jira-accent cursor-pointer p-3 group"
    >
      <div className="text-sm text-jira-text mb-3 leading-snug">
        {ticket.title}
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <TypeIcon type={ticket.type} />
          <span className="text-[11px] text-jira-subtle font-mono">
            {projectKey}-{ticket.number}
          </span>
          <PriorityIcon priority={ticket.priority} />
        </div>
        <Avatar name={ticket.assignee} size={22} />
      </div>
    </div>
  );
}
