export type Ticket = {
  id: string;
  number: number;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  type: string;
  assignee: string | null;
  reporter: string | null;
  order: number;
  createdAt: string | Date;
  updatedAt: string | Date;
  projectId: string;
};

export type Project = {
  id: string;
  key: string;
  name: string;
  description: string | null;
  color: string;
  createdAt: string | Date;
};

export type ProjectWithTickets = Project & { tickets: Ticket[] };

export type Comment = {
  id: string;
  body: string;
  author: string;
  createdAt: string | Date;
  ticketId: string;
};

export type Activity = {
  id: string;
  action: string;
  field: string | null;
  fromValue: string | null;
  toValue: string | null;
  author: string;
  createdAt: string | Date;
  ticketId: string;
};

export type TicketDetail = Ticket & {
  project: Project;
  comments: Comment[];
  activities: Activity[];
};
