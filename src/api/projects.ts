import { api } from './client';

export type Project = {
  _id: string;
  name: string;
  description?: string;
  color?: string;
  startDate?: string;
  deadline?: string;
  endDate?: string;
  status: 'active' | 'completed' | 'archived';
};

export async function listProjects(): Promise<Project[]> {
  const res = await api.get<Project[]>('/projects');
  return res.data;
}

export type CreateProjectInput = {
  name: string;
  description?: string;
  color?: string;
  deadline?: string;
  startDate?: string;
};

export async function createProject(data: CreateProjectInput): Promise<Project> {
  const res = await api.post<Project>('/projects', data);
  return res.data;
} 