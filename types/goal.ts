export interface Goal {
  id: string;
  title: string;
  description: string;

  isPrimary: boolean;

  deadline?: Date;

  progress: number;

  createdAt: Date;
}