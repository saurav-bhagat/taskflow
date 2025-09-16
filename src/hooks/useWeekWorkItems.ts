import { useEffect, useState } from 'react';
import { listWorkItems, WorkItem } from '../api/workItems';
import { toISO } from '../utils/dates';

export function useWeekWorkItems(weekStart: Date, weekEnd: Date) {
  const [data, setData] = useState<WorkItem[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  async function fetchItems() {
    setLoading(true);
    setError(null);
    try {
      const res = await listWorkItems({
        itemKind: 'task',
        dueAfter: toISO(weekStart),
        dueBefore: toISO(weekEnd)
      });
      const filtered = res.filter((w) => w.status !== 'done' && w.status !== 'cancelled');
      setData(filtered);
    } catch (e) {
      setError(e as Error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weekStart.getTime(), weekEnd.getTime()]);

  return { data, loading, error, refetch: fetchItems };
} 