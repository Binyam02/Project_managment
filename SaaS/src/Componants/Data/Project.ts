export interface ProjectItem {
  id: string;
  title: string;
  dueDate: string;
  progress: number;
  status: 'In Progress' | 'In Review' | 'Pending';
  team: string[];
}

export const projectsList: ProjectItem[] = [
  {
    id: '1',
    title: 'Website Redesign',
    dueDate: 'May 25, 2025',
    progress: 75,
    status: 'In Progress',
    team: ['Alice', 'Bob', 'Charlie'],
  },
  {
    id: '2',
    title: 'ERP Dashboard',
    dueDate: 'May 28, 2025',
    progress: 35,
    status: 'In Progress',
    team: ['Dave', 'Eve', 'Frank'],
  },
  {
    id: '3',
    title: 'Mobile App Design',
    dueDate: 'May 30, 2025',
    progress: 90,
    status: 'In Review',
    team: ['Grace', 'Heidi', 'Ivan'],
  },
  {
    id: '4',
    title: 'Marketing Campaign',
    dueDate: 'Jun 05, 2025',
    progress: 20,
    status: 'Pending',
    team: ['Judy', 'Mallory', 'Oscar'],
  },
  {
    id: '5',
    title: 'Admin Dashboard',
    dueDate: 'Jun 10, 2025',
    progress: 60,
    status: 'In Progress',
    team: ['Peggy', 'Sybil', 'Trent'],
  },
];
