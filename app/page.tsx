
import GoalsCard from "../components/GoalsCard";
import { goals } from "../features/goals/data";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-10">
      <h1 className="text-4xl font-bold mb-8">
        StudyOS Dashboard
      </h1>

      <div className="grid gap-4">
        {goals.map((goal) => (
  <GoalsCard
    key={goal.id}
    goal={goal}
  />
))}
      </div>
    </main>
  );
}