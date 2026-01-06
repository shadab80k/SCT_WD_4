// Task type definitions for the To-Do application

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string | null;
  dueTime: string | null;
  completed: boolean;
  createdAt: string;
}

export type TaskStatus = 'pending' | 'completed' | 'overdue';

export type SortOption = 'dueDate' | 'status' | 'createdAt';

export type FilterOption = 'all' | 'pending' | 'completed' | 'overdue';
