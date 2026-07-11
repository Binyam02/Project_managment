export interface User {
  id: string;
  name: string;
  role: string;
  email: string;
  status: 'Online' | 'Offline';
}

export const usersList: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    role: 'Admin',
    email: 'alice@example.com',
    status: 'Online',
  },
  {
    id: '2',
    name: 'Bob Smith',
    role: 'Editor',
    email: 'bob@example.com',
    status: 'Offline',
  },
  {
    id: '3',
    name: 'Charlie Davis',
    role: 'Viewer',
    email: 'charlie@example.com',
    status: 'Online',
  },
  {
    id: '4',
    name: 'Diana Prince',
    role: 'Admin',
    email: 'diana@example.com',
    status: 'Offline',
  },
  {
    id: '5',
    name: 'Ethan Hunt',
    role: 'Editor',
    email: 'ethan@example.com',
    status: 'Online',
  },
];
