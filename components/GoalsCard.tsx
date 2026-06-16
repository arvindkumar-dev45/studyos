import { Goal } from "../types/goal";

interface GoalCardProps {
  goal: Goal;
}

export default function GoalCard({
  goal,
}: GoalCardProps) {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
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
  );
}