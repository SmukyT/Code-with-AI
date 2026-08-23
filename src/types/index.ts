export interface DailyProblem {
  date: string; // Format YYYY-MM-DD
  text: string;
  isCompleted: boolean;
  updatedAt: string;
}

export interface IdeaCategory {
  id: string;
  name: string;
  description: string;
  iconName: string;
}
