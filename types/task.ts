export type TaskStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "SKIPPED"
  | "OVERDUE";

export interface Task {
  id: string;

  milestoneId: string;

  title: string;

  description: string;

  plannedHours: number;

  actualHours: number;

  dueHours: number;

  progress: number;

  status: TaskStatus;

  createdAt: Date;
}