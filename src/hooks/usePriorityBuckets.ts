import { useMemo } from 'react';
import type { WorkItem } from '../api/workItems';

export type PriorityBuckets = {
  urgentImportant: WorkItem[];
  important: WorkItem[];
  others: WorkItem[];
};

export function usePriorityBuckets(items: WorkItem[] | null, weekStart: Date, weekEnd: Date): PriorityBuckets {
  return useMemo(() => {
    if (!items) return { urgentImportant: [], important: [], others: [] };
    const isUrgent = (wi: WorkItem) => {
      if (!wi.dueAt) return false;
      const due = new Date(wi.dueAt).getTime();
      return due >= weekStart.getTime() && due <= weekEnd.getTime();
    };
    const isImportant = (wi: WorkItem) => (wi.importance ?? 3) >= 4;

    const urgentImportant: WorkItem[] = [];
    const important: WorkItem[] = [];
    const others: WorkItem[] = [];

    for (const wi of items) {
      if (isImportant(wi) && isUrgent(wi)) urgentImportant.push(wi);
      else if (isImportant(wi)) important.push(wi);
      else others.push(wi);
    }

    return { urgentImportant, important, others };
  }, [items, weekStart.getTime(), weekEnd.getTime()]);
} 