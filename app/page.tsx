import { goals } from "../features/goals/data";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-10">
      <h1 className="text-4xl font-bold mb-8">
        StudyOS Dashboard
      </h1>

      <div className="grid gap-4">
        {goals.map((goal) => (
          <div
            key={goal.id}
            className="bg-white p-5 rounded-xl shadow"
          >
            <h2 className="text-2xl font-semibold">
              {goal.title}
            </h2>

            <p className="text-gray-600">
              {goal.description}
            </p>

            <p className="mt-2">
              Progress: {goal.progress}%
            </p>

            {goal.isPrimary && (
              <span className="inline-block mt-2 rounded bg-blue-100 px-3 py-1 text-sm">
                Primary Goal
              </span>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}