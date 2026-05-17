export type Priority = 'High' | 'Medium' | 'Low';

export interface Task {
  id: string;
  title: string;
  subject: string;
  dueDate: string; // ISO string
  priority: Priority;
  notes?: string;
  completed: boolean;
  reminder: boolean;
}

export interface UserProfile {
  name: string;
  school: string;
  goal: string;
  avatar?: string;
}

export type Page = 'home' | 'calendar' | 'add' | 'progress' | 'profile';
