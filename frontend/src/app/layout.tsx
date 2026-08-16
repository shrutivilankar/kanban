import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kanban Board - Manage Your Tasks',
  description: 'A simple and elegant Kanban board for managing tasks with drag-and-drop functionality',
  keywords: 'kanban, board, task management, productivity',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
