import { addDays, subDays } from 'date-fns';

export type Course = {
  id: string;
  name: string;
  code: string;
  color: string;
};

export type TaskStatus = 'todo' | 'in-progress' | 'done';

export type Assignment = {
  id: string;
  title: string;
  courseId: string;
  dueDate: Date;
  status: TaskStatus;
  type: 'homework' | 'quiz' | 'project' | 'reading';
};

const today = new Date();

export const courses: Course[] = [
  { id: 'c1', name: 'Introduction to Computer Science', code: 'CS101', color: 'bg-blue-500' },
  { id: 'c2', name: 'Calculus II', code: 'MATH201', color: 'bg-green-500' },
  { id: 'c3', name: 'Modern Physics', code: 'PHYS301', color: 'bg-purple-500' },
  { id: 'c4', name: 'English Literature', code: 'ENG102', color: 'bg-orange-500' },
];

export const assignments: Assignment[] = [
  {
    id: 'a1',
    title: 'Chapter 4 Programming Exercise',
    courseId: 'c1',
    dueDate: addDays(today, 2),
    status: 'todo',
    type: 'homework',
  },
  {
    id: 'a2',
    title: 'Midterm Essay',
    courseId: 'c4',
    dueDate: addDays(today, 5),
    status: 'in-progress',
    type: 'project',
  },
  {
    id: 'a3',
    title: 'Integration Worksheet',
    courseId: 'c2',
    dueDate: addDays(today, 1),
    status: 'todo',
    type: 'homework',
  },
  {
    id: 'a4',
    title: 'Quantum Mechanics Reading',
    courseId: 'c3',
    dueDate: addDays(today, 0), // Due today
    status: 'todo',
    type: 'reading',
  },
  {
    id: 'a5',
    title: 'Quiz 2',
    courseId: 'c1',
    dueDate: addDays(today, 7),
    status: 'todo',
    type: 'quiz',
  },
  {
    id: 'a6',
    title: 'Homework 1',
    courseId: 'c2',
    dueDate: subDays(today, 2),
    status: 'done',
    type: 'homework',
  },
];
