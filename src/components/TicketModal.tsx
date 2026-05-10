"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  PRIORITIES,
  STATUSES,
  TYPES,
  priorityMeta,
  statusLabel,
  typeMeta,
} from "@/lib/constants";
import type { Comment, Ticket, TicketDetail } from "@/types";
import { Avatar } from "./Avatar";
import { TypeIcon } from "./Badges";

type Props = {
  ticketId: string;
  onClose: () => void;
  onUpdated: (t: Ticket) => void;
  onDeleted: (id: string) => void;
};

export function TicketModal({
  ticketId,
  onClose,
  onUpdated,
  onDeleted,
}: Props) {
  const router = useRouter();
  const [ticket, setTicket] = useState<TicketDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [titleDraft, setTitleDraft] = useState("");
  const [descDraft, setDescDraft] = useState("");
  const [descEditing, setDescEditing] = useState(false);
  const [commentDraft, setCommentDraft] = useState("");
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`/api/tickets/${ticketId}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        setTicket(data);
        setTitleDraft(data.title ?? "");
        setDescDraft(data.description ?? "");
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [ticketId]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function patch(payload: Partial<Ticket>) {
    if (!ticket) return;
    const res = await fetch(`/api/tickets/${ticket.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return;
    const updated = await res.json();
    setTicket({ ...ticket, ...updated });
    onUpdated(updated);
    refreshActivities();
  }

  async function refreshActivities() {
    if (!ticket) return;
    const fresh = await fetch(`/api/tickets/${ticket.id}`).then((r) => r.json());
    setTicket(fresh);
  }

  async function postComment() {
    if (!ticket || !commentDraft.trim()) return;
    setPosting(true);
    const res = await fetch(`/api/tickets/${ticket.id}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: commentDraft }),
    });
    setPosting(false);
    if (!res.ok) return;
    const comment: Comment = await res.json();
    setTicket({
      ...ticket,
      comments: [...ticket.comments, comment],
    });
    setCommentDraft("");
    refreshActivities();
  }

  async function deleteTicket() {
    if (!ticket) return;
    if (!confirm("Delete this ticket? This cannot be undone.")) return;
    const res = await fetch(`/api/tickets/${ticket.id}`, { method: "DELETE" });
    if (res.ok) {
      onDeleted(ticket.id);
      router.refresh();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 py-10 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-4xl rounded-md shadow-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {loading || !ticket ? (
          <div className="p-10 text-center text-jira-subtle">Loading…</div>
        ) : (
          <>
            <div className="px-6 py-3 border-b border-jira-border flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-jira-subtle">
                <TypeIcon type={ticket.type} size={16} />
                <span className="font-mono">
                  {ticket.project.key}-{ticket.number}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={deleteTicket}
                  className="text-sm text-jira-subtle hover:text-red-600"
                >
                  Delete
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-2xl leading-none text-jira-subtle hover:text-jira-text"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 py-6">
              <div className="md:col-span-2 space-y-6">
                <input
                  value={titleDraft}
                  onChange={(e) => setTitleDraft(e.target.value)}
                  onBlur={() => {
                    if (titleDraft.trim() && titleDraft !== ticket.title) {
                      patch({ title: titleDraft.trim() });
                    } else {
                      setTitleDraft(ticket.title);
                    }
                  }}
                  className="w-full text-xl font-semibold focus:outline-none focus:bg-jira-bg rounded px-2 py-1 -mx-2 hover:bg-jira-bg/60"
                />

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-jira-subtle mb-1">
                    Description
                  </div>
                  {descEditing ? (
                    <div>
                      <textarea
                        value={descDraft}
                        onChange={(e) => setDescDraft(e.target.value)}
                        autoFocus
                        rows={5}
                        className="w-full border border-jira-border rounded p-2 text-sm focus:outline-none focus:border-jira-accent"
                      />
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            patch({ description: descDraft });
                            setDescEditing(false);
                          }}
                          className="bg-jira-accent hover:bg-jira-accentHover text-white text-sm px-3 py-1 rounded"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDescDraft(ticket.description ?? "");
                            setDescEditing(false);
                          }}
                          className="text-sm text-jira-subtle px-3 py-1 hover:text-jira-text"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => setDescEditing(true)}
                      className="text-sm text-jira-text whitespace-pre-wrap rounded px-2 py-2 -mx-2 hover:bg-jira-bg cursor-text min-h-[60px]"
                    >
                      {ticket.description || (
                        <span className="text-jira-subtle">
                          Add a description…
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-jira-subtle mb-2">
                    Comments
                  </div>
                  <div className="flex gap-2 mb-4">
                    <Avatar name="You" size={28} />
                    <div className="flex-1">
                      <textarea
                        value={commentDraft}
                        onChange={(e) => setCommentDraft(e.target.value)}
                        placeholder="Add a comment…"
                        rows={commentDraft ? 3 : 1}
                        className="w-full border border-jira-border rounded p-2 text-sm focus:outline-none focus:border-jira-accent resize-none"
                      />
                      {commentDraft.trim() && (
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            disabled={posting}
                            onClick={postComment}
                            className="bg-jira-accent hover:bg-jira-accentHover disabled:opacity-50 text-white text-sm px-3 py-1 rounded"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setCommentDraft("")}
                            className="text-sm text-jira-subtle px-3 py-1 hover:text-jira-text"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  <ul className="space-y-4">
                    {ticket.comments.length === 0 && (
                      <li className="text-sm text-jira-subtle">
                        No comments yet.
                      </li>
                    )}
                    {ticket.comments.map((c) => (
                      <li key={c.id} className="flex gap-2">
                        <Avatar name={c.author} size={28} />
                        <div className="flex-1">
                          <div className="text-sm">
                            <span className="font-semibold">{c.author}</span>
                            <span className="text-xs text-jira-subtle ml-2">
                              {new Date(c.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <div className="text-sm whitespace-pre-wrap">
                            {c.body}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="space-y-4">
                <Field label="Status">
                  <select
                    value={ticket.status}
                    onChange={(e) => patch({ status: e.target.value })}
                    className="w-full px-2 py-1.5 text-sm rounded border border-jira-border bg-white focus:outline-none focus:border-jira-accent"
                  >
                    {STATUSES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Assignee">
                  <input
                    defaultValue={ticket.assignee ?? ""}
                    placeholder="Unassigned"
                    onBlur={(e) => {
                      const v = e.target.value.trim();
                      if (v !== (ticket.assignee ?? "")) {
                        patch({ assignee: v || null });
                      }
                    }}
                    className="w-full px-2 py-1.5 text-sm rounded border border-jira-border focus:outline-none focus:border-jira-accent"
                  />
                </Field>

                <Field label="Reporter">
                  <input
                    defaultValue={ticket.reporter ?? ""}
                    placeholder="—"
                    disabled
                    className="w-full px-2 py-1.5 text-sm rounded border border-jira-border bg-jira-bg text-jira-subtle"
                  />
                </Field>

                <Field label="Priority">
                  <select
                    value={ticket.priority}
                    onChange={(e) => patch({ priority: e.target.value })}
                    className="w-full px-2 py-1.5 text-sm rounded border border-jira-border bg-white focus:outline-none focus:border-jira-accent"
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Type">
                  <select
                    value={ticket.type}
                    onChange={(e) => patch({ type: e.target.value })}
                    className="w-full px-2 py-1.5 text-sm rounded border border-jira-border bg-white focus:outline-none focus:border-jira-accent"
                  >
                    {TYPES.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="pt-3 border-t border-jira-border text-xs text-jira-subtle space-y-1">
                  <div>
                    Created {new Date(ticket.createdAt).toLocaleString()}
                  </div>
                  <div>
                    Updated {new Date(ticket.updatedAt).toLocaleString()}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-jira-subtle mb-2">
                    Activity
                  </div>
                  <ul className="space-y-2 max-h-64 overflow-y-auto pr-1 scrollbar-thin">
                    {ticket.activities.length === 0 && (
                      <li className="text-xs text-jira-subtle">
                        No activity yet.
                      </li>
                    )}
                    {ticket.activities.map((a) => (
                      <li key={a.id} className="text-xs text-jira-subtle">
                        <span className="font-medium text-jira-text">
                          {a.author}
                        </span>{" "}
                        {describeActivity(a)}
                        <div className="text-[10px]">
                          {new Date(a.createdAt).toLocaleString()}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wider text-jira-subtle mb-1">
        {label}
      </div>
      {children}
    </div>
  );
}

function describeActivity(a: {
  action: string;
  field: string | null;
  fromValue: string | null;
  toValue: string | null;
}) {
  if (a.action === "created") return "created this ticket";
  if (a.action === "commented") return "added a comment";
  if (a.action === "status_changed") {
    return `moved this from ${statusLabel(a.fromValue ?? "")} to ${statusLabel(
      a.toValue ?? ""
    )}`;
  }
  if (a.field === "priority") {
    return `changed priority from ${priorityMeta(a.fromValue ?? "medium").label} to ${priorityMeta(a.toValue ?? "medium").label}`;
  }
  if (a.field === "type") {
    return `changed type from ${typeMeta(a.fromValue ?? "task").label} to ${typeMeta(a.toValue ?? "task").label}`;
  }
  if (a.field) {
    return `updated ${a.field}`;
  }
  return a.action;
}
