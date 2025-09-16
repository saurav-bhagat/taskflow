import React, { useMemo, useState } from 'react';
import { View, Text, RefreshControl, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import WeekCalendar from '../components/WeekCalendar';
import { useWeek } from '../hooks/useWeek';
import { useWeekWorkItems } from '../hooks/useWeekWorkItems';
import { usePriorityBuckets } from '../hooks/usePriorityBuckets';
import PrioritySection from '../components/PrioritySection';
import { updateWorkItem } from '../api/workItems';

export default function HomeScreen() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const { weekStart, weekEnd } = useWeek(selectedDate);
  const { data, loading, refetch } = useWeekWorkItems(weekStart, weekEnd);
  const { urgentImportant, important, others } = usePriorityBuckets(data, weekStart, weekEnd);

  const onToggleDone = async (id: string) => {
    const item = (data || []).find((x) => x._id === id);
    if (!item) return;
    const nextStatus = item.status === 'done' ? 'planned' : 'done';
    await updateWorkItem(id, { status: nextStatus });
    await refetch();
  };

  return (
    <SafeAreaView className="flex-1 bg-muted">
      <View className="flex-1 px-4 py-3">
        <Text className="text-2xl font-semibold mb-3">Weekly Tasks</Text>

        <WeekCalendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />

        <ScrollView className="mt-2" refreshControl={<RefreshControl refreshing={loading} onRefresh={refetch} />}>
          <PrioritySection title="Urgent & Important" items={urgentImportant} onToggleDone={onToggleDone} />
          <PrioritySection title="Important" items={important} onToggleDone={onToggleDone} />
          <PrioritySection title="Others" items={others} onToggleDone={onToggleDone} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
} 