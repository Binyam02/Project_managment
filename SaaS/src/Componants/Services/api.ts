const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'https://api.example.com';

type QueryParams = Record<string, string | number | boolean | undefined>;

type ApiBody = BodyInit | object | null;

interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  query?: QueryParams;
  body?: ApiBody;
}

function buildUrl(path: string, query?: QueryParams) {
  const baseUrl = API_BASE_URL.endsWith('/') ? API_BASE_URL : `${API_BASE_URL}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const url = new URL(cleanPath, baseUrl);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}

async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { query, headers, body, ...fetchOptions } = options;
  const url = buildUrl(path, query);

  const requestBody =
    body instanceof FormData || body instanceof URLSearchParams || typeof body === 'string' || body == null
      ? body
      : JSON.stringify(body);

  const isFormData = body instanceof FormData;

  const response = await fetch(url, {
    headers: {
      ...(!isFormData && { 'Content-Type': 'application/json' }),
      ...headers,
    },
    ...(requestBody != null && { body: requestBody as BodyInit }),
    ...fetchOptions,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API request failed ${response.status} ${response.statusText}: ${errorText}`);
  }

  if (response.status === 204) {
    return undefined as unknown as T;
  }

  return response.json() as Promise<T>;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  status: 'Online' | 'Offline';
}

export interface Project {
  id: string;
  title: string;
  dueDate: string;
  progress: number;
  status: 'In Progress' | 'In Review' | 'Pending' | 'Completed';
  team: string[];
}

export interface Task {
  id: string;
  title: string;
  project: string;
  date: string;
  priorityColor: string;
  status?: 'To Do' | 'In Progress' | 'In Review' | 'Done';
  assignee?: string;
}

// ---------------------------------------------------------------------------
// Mock data – used when VITE_API_BASE_URL is not set in the environment
// ---------------------------------------------------------------------------

const USE_MOCK = !import.meta.env.VITE_API_BASE_URL;

const MOCK_PROJECTS: Project[] = [
  { id: 'p1', title: 'Project Alpha', status: 'In Progress', progress: 45, dueDate: '2026-09-30', team: ['Alice', 'Bob'] },
  { id: 'p2', title: 'Project Beta',  status: 'Completed',   progress: 100, dueDate: '2026-07-15', team: ['Charlie'] },
  { id: 'p3', title: 'Project Gamma', status: 'Pending',     progress: 0,   dueDate: '2026-10-10', team: ['Dana', 'Eli'] },
];

const MOCK_TASKS: Task[] = [
  { id: 't1', title: 'Design Landing', project: 'Project Alpha', date: '2026-08-15', priorityColor: '#3b82f6', status: 'In Progress', assignee: 'Alice' },
  { id: 't2', title: 'Backend API',    project: 'Project Beta',  date: '2026-07-01', priorityColor: '#22c55e', status: 'Done',        assignee: 'Bob' },
  { id: 't3', title: 'User Testing',   project: 'Project Gamma', date: '2026-09-10', priorityColor: '#f59e0b', status: 'To Do',       assignee: 'Charlie' },
];

const MOCK_TEAM: TeamMember[] = [
  { id: 'm1', name: 'Alice Johnson', role: 'Frontend Dev',  email: 'alice@example.com',   status: 'Online' },
  { id: 'm2', name: 'Bob Smith',     role: 'Backend Dev',   email: 'bob@example.com',     status: 'Offline' },
  { id: 'm3', name: 'Charlie Lee',   role: 'UI Designer',   email: 'charlie@example.com', status: 'Online' },
];

// ---------------------------------------------------------------------------
// Exported API functions
// ---------------------------------------------------------------------------

export const login = (credentials: AuthCredentials) =>
  apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: credentials,
  });

export const register = (credentials: AuthCredentials) =>
  apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: credentials,
  });

export const fetchTeamMembers = (): Promise<TeamMember[]> => {
  if (USE_MOCK) return Promise.resolve(MOCK_TEAM);
  return apiRequest<TeamMember[]>('/team/members');
};

export const fetchProjects = (query?: { status?: string; search?: string }): Promise<Project[]> => {
  if (USE_MOCK) return Promise.resolve(MOCK_PROJECTS);
  return apiRequest<Project[]>('/projects', { query });
};

export const fetchTasks = (query?: { status?: string; assignee?: string }): Promise<Task[]> => {
  if (USE_MOCK) return Promise.resolve(MOCK_TASKS);
  return apiRequest<Task[]>('/tasks', { query });
};

export const createProject = (project: Omit<Project, 'id'>): Promise<Project> => {
  if (USE_MOCK) return Promise.resolve({ ...project, id: `p${Date.now()}` });
  return apiRequest<Project>('/projects', { method: 'POST', body: project });
};

export const createTask = (task: Omit<Task, 'id'>): Promise<Task> => {
  if (USE_MOCK) return Promise.resolve({ ...task, id: `t${Date.now()}` });
  return apiRequest<Task>('/tasks', { method: 'POST', body: task });
};

export const updateTask = (taskId: string, updates: Partial<Task>): Promise<Task> => {
  if (USE_MOCK) return Promise.resolve({ id: taskId, title: '', project: '', date: '', priorityColor: '', ...updates });
  return apiRequest<Task>(`/tasks/${taskId}`, { method: 'PATCH', body: updates });
};

export const deleteTask = (taskId: string): Promise<void> => {
  if (USE_MOCK) return Promise.resolve();
  return apiRequest<void>(`/tasks/${taskId}`, { method: 'DELETE' });
};

export default {
  login,
  register,
  fetchTeamMembers,
  fetchProjects,
  fetchTasks,
  createProject,
  createTask,
  updateTask,
  deleteTask,
};
