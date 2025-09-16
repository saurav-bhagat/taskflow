import { api } from './client';

export type WorkItem = {
  _id: string;
  title: string;
  notes?: string;
  projectId?: string;
  itemKind: 'task' | 'reminder';
  status: 'backlog' | 'planned' | 'in_progress' | 'done' | 'cancelled';
  importance: number;
  dueAt?: string;
  estimateMinutes?: number;
  tags?: string[];
  recurrenceRule?: string;
  recurrenceEnd?: string;
  defaultDurationMinutes?: number;
  createdAt: string;
  updatedAt: string;
};

export type CreateWorkItemInput = {
  title: string;
  itemKind: 'task' | 'reminder';
  status?: 'backlog' | 'planned';
  projectId?: string;
  dueAt?: string;
  importance?: number;
  estimateMinutes?: number;
  tags?: string[];
};

export async function createWorkItem(data: CreateWorkItemInput): Promise<WorkItem> {
  const res = await api.post<WorkItem>('/work-items', data);
  return res.data;
}

export async function listWorkItems(params?: Record<string, string>): Promise<WorkItem[]> {
  const res = await api.get<WorkItem[]>('/work-items', { params });
  return res.data;
}

export type UpdateWorkItemInput = Partial<Pick<WorkItem, 'title' | 'notes' | 'projectId' | 'itemKind' | 'status' | 'importance' | 'dueAt' | 'estimateMinutes' | 'tags'>>;

export async function updateWorkItem(id: string, data: UpdateWorkItemInput): Promise<WorkItem> {
  const res = await api.patch<WorkItem>(`/work-items/${id}`, data);
  return res.data;
} 