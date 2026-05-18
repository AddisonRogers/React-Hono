import { createFileRoute } from '@tanstack/react-router';

function Home() {
  return (
    <div className="w-full h-full rounded-2xl p-8 bg-gray-700">
      <h1 className="font-bold text-4xl">Welcome to TanStack Start</h1>
      <p className="mt-4 text-lg">
        Edit <code>src/routes/index.tsx</code> to get started.
      </p>
    </div>
  );
}

export const Route = createFileRoute('/')({ component: Home });
