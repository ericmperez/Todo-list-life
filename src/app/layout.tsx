import "./globals.css";
import type { Metadata } from "next";
import { Sidebar } from "@/components/Sidebar";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Todo-list-life — Project Tracker",
  description: "A Jira-inspired project tracker.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, key: true, name: true, color: true },
  });

  return (
    <html lang="en">
      <body className="font-sans text-jira-text">
        <div className="flex h-screen overflow-hidden">
          <Sidebar projects={projects} />
          <main className="flex-1 overflow-hidden bg-jira-bg">{children}</main>
        </div>
      </body>
    </html>
  );
}
