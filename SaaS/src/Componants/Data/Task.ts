export interface KanbanTask {
  id: string;
  title: string;
  project: string;
  date: string;
  priorityColor: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
  bgColor: string;
  titleColor: string;
  tasks: KanbanTask[];
}

export const kanbanData: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To Do',
    bgColor: '#F3F4F6',
    titleColor: '#111827',
    tasks: [
      { id: 't1', title: 'Create wireframes', project: 'Website Redesign', date: 'May 25', priorityColor: '#EF4444' },
      { id: 't2', title: 'Research competitors', project: 'Marketing', date: 'May 24', priorityColor: '#F59E0B' },
      { id: 't3', title: 'Write documentation', project: 'Admin Dashboard', date: 'May 26', priorityColor: '#10B981' },
    ]
  },
  {
    id: 'inprogress',
    title: 'In Progress',
    bgColor: '#EFF6FF',
    titleColor: '#1A56DB',
    tasks: [
      { id: 't4', title: 'Design landing page', project: 'Website Redesign', date: 'May 22', priorityColor: '#EF4444' },
      { id: 't5', title: 'API integration', project: 'ERP Dashboard', date: 'May 24', priorityColor: '#F59E0B' },
      { id: 't6', title: 'Setup database', project: 'Mobile App', date: 'May 25', priorityColor: '#10B981' },
    ]
  },
  {
    id: 'inreview',
    title: 'In Review',
    bgColor: '#FFFBEB',
    titleColor: '#D97706',
    tasks: [
      { id: 't7', title: 'Dashboard layout', project: 'ERP Dashboard', date: 'May 21', priorityColor: '#F59E0B' },
      { id: 't8', title: 'User flow design', project: 'Mobile App', date: 'May 22', priorityColor: '#EF4444' },
    ]
  },
  {
    id: 'done',
    title: 'Done',
    bgColor: '#F0FDF4',
    titleColor: '#059669',
    tasks: [
      { id: 't9', title: 'Project planning', project: 'Marketing', date: 'May 18', priorityColor: '#10B981' },
      { id: 't10', title: 'Team meeting', project: 'General', date: 'May 19', priorityColor: '#10B981' },
      { id: 't11', title: 'Logo design', project: 'Branding', date: 'May 20', priorityColor: '#10B981' },
    ]
  }
];
