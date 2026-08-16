'use client';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b-2 border-accent-yellow shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-4xl font-bold text-navy-dark">Kanban Board</h1>
          <p className="text-gray-text mt-1">Manage your tasks with ease</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <p className="text-gray-text">Board content will load here</p>
      </div>
    </main>
  );
}
