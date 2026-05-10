"use client";

import { useEffect, useState } from "react";
import { PRIORITIES, STATUSES, TYPES } from "@/lib/constants";
import type { Ticket } from "@/types";

type Props = {
  projectId: string;
  projectKey: string;
  defaultStatus: string;
  onClose: () => void;
  onCreated: (t: Ticket) => void;
};

export function NewTicketModal({
  projectId,
  projectKey,
  defaultStatus,
  onClose,
  onCreated,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(defaultStatus);
  const [priority, setPriority] = useState("medium");
  const [type, setType] = useState("task");
  const [assignee, setAssignee] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const res = await fetch("/api/tickets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectId,
        title,
        description,
        status,
        priority,
        type,
        assignee: assignee || null,
      }),
    });
    setSubmitting(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Failed to create ticket");
      return;
    }
    const created = await res.json();
    onCreated(created);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 py-10 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-xl rounded-md shadow-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-3 border-b border-jira-border flex items-center justify-between">
          <div className="font-semibold">
            Create ticket in{" "}
            <span className="font-mono text-jira-subtle">{projectKey}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-2xl leading-none text-jira-subtle hover:text-jira-text"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <Field label="Title" required>
            <input
              autoFocus
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-2 py-1.5 text-sm rounded border border-jira-border focus:outline-none focus:border-jira-accent"
            />
          </Field>
          <Field label="Description">
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-2 py-1.5 text-sm rounded border border-jira-border focus:outline-none focus:border-jira-accent"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Status">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-2 py-1.5 text-sm rounded border border-jira-border bg-white focus:outline-none focus:border-jira-accent"
              >
                {STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Type">
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-2 py-1.5 text-sm rounded border border-jira-border bg-white focus:outline-none focus:border-jira-accent"
              >
                {TYPES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Priority">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-2 py-1.5 text-sm rounded border border-jira-border bg-white focus:outline-none focus:border-jira-accent"
              >
                {PRIORITIES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Assignee">
              <input
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                placeholder="Unassigned"
                className="w-full px-2 py-1.5 text-sm rounded border border-jira-border focus:outline-none focus:border-jira-accent"
              />
            </Field>
          </div>

          {error && <div className="text-sm text-red-600">{error}</div>}

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="text-sm text-jira-subtle px-3 py-1.5 hover:text-jira-text"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || !title.trim()}
              className="bg-jira-accent hover:bg-jira-accentHover disabled:opacity-50 text-white text-sm px-4 py-1.5 rounded"
            >
              {submitting ? "Creating…" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wider text-jira-subtle mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </div>
      {children}
    </div>
  );
}
