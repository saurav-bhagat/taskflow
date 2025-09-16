import { useMemo } from 'react';
import { addWeeks, eachDayOfWeek, endOfWeek, startOfWeek } from '../utils/dates';

export function useWeek(date: Date) {
  const weekStart = useMemo(() => startOfWeek(date), [date]);
  const weekEnd = useMemo(() => endOfWeek(date), [date]);
  const days = useMemo(() => eachDayOfWeek(weekStart), [weekStart]);

  const nextWeek = (d: Date = date) => addWeeks(d, 1);
  const prevWeek = (d: Date = date) => addWeeks(d, -1);

  return { weekStart, weekEnd, days, nextWeek, prevWeek };
} 