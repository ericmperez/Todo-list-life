import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.activity.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.project.deleteMany();

  const webApp = await prisma.project.create({
    data: {
      key: "WEB",
      name: "Web Application",
      description: "Marketing site and customer dashboard.",
      color: "#0052CC",
    },
  });

  const mobile = await prisma.project.create({
    data: {
      key: "MOB",
      name: "Mobile App",
      description: "iOS and Android applications.",
      color: "#36B37E",
    },
  });

  const tickets = [
    {
      projectId: webApp.id,
      number: 1,
      title: "Add dark mode toggle to settings",
      description: "Users should be able to switch between light and dark themes.",
      status: "todo",
      priority: "medium",
      type: "feature",
      assignee: "Alex Kim",
      reporter: "Priya Patel",
      order: 0,
    },
    {
      projectId: webApp.id,
      number: 2,
      title: "Fix login redirect loop on Safari",
      description: "After OAuth callback, Safari users get stuck in a redirect loop.",
      status: "in_progress",
      priority: "highest",
      type: "bug",
      assignee: "Jordan Lee",
      reporter: "Sam Rivera",
      order: 0,
    },
    {
      projectId: webApp.id,
      number: 3,
      title: "Upgrade Next.js to 14.2",
      description: "Pull in latest security patches and performance improvements.",
      status: "in_review",
      priority: "high",
      type: "task",
      assignee: "Priya Patel",
      reporter: "Alex Kim",
      order: 0,
    },
    {
      projectId: webApp.id,
      number: 4,
      title: "Write E2E tests for checkout flow",
      status: "todo",
      priority: "high",
      type: "task",
      assignee: "Sam Rivera",
      reporter: "Jordan Lee",
      order: 1,
    },
    {
      projectId: webApp.id,
      number: 5,
      title: "Polish onboarding empty states",
      status: "done",
      priority: "low",
      type: "feature",
      assignee: "Alex Kim",
      reporter: "Priya Patel",
      order: 0,
    },
    {
      projectId: mobile.id,
      number: 1,
      title: "Push notifications opt-in screen",
      description: "Show a friendly prompt before requesting native permission.",
      status: "todo",
      priority: "medium",
      type: "feature",
      assignee: "Jordan Lee",
      reporter: "Alex Kim",
      order: 0,
    },
    {
      projectId: mobile.id,
      number: 2,
      title: "Crash on cold start (Android 14)",
      status: "in_progress",
      priority: "highest",
      type: "bug",
      assignee: "Sam Rivera",
      reporter: "Priya Patel",
      order: 0,
    },
    {
      projectId: mobile.id,
      number: 3,
      title: "Add biometric login",
      status: "done",
      priority: "high",
      type: "feature",
      assignee: "Priya Patel",
      reporter: "Jordan Lee",
      order: 0,
    },
  ];

  for (const t of tickets) {
    await prisma.ticket.create({ data: t });
  }

  const firstTicket = await prisma.ticket.findFirst({
    where: { projectId: webApp.id, number: 2 },
  });

  if (firstTicket) {
    await prisma.comment.create({
      data: {
        ticketId: firstTicket.id,
        body: "Reproduced on Safari 17. Looking into the cookie SameSite setting.",
        author: "Jordan Lee",
      },
    });
    await prisma.comment.create({
      data: {
        ticketId: firstTicket.id,
        body: "Likely related to the auth cookie missing the Secure attribute.",
        author: "Alex Kim",
      },
    });
    await prisma.activity.create({
      data: {
        ticketId: firstTicket.id,
        action: "status_changed",
        field: "status",
        fromValue: "todo",
        toValue: "in_progress",
        author: "Jordan Lee",
      },
    });
  }

  console.log("Seeded:", {
    projects: 2,
    tickets: tickets.length,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
