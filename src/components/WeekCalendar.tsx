import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { eachDayOfWeek, formatDayLabel, isSameDay, startOfWeek, addWeeks } from '../utils/dates';

type Props = {
  selectedDate: Date;
  onSelectDate: (d: Date) => void;
};

export default function WeekCalendar({ selectedDate, onSelectDate }: Props) {
  const weekStart = startOfWeek(selectedDate);
  const days = eachDayOfWeek(weekStart);

  return (
    <View className="bg-card rounded-2xl shadow-card p-3">
      <View className="flex-row justify-between items-center mb-2">
        <Pressable className="px-3 py-2 rounded-xl border border-gray-300" onPress={() => onSelectDate(addWeeks(selectedDate, -1))}>
          <Text>{'<'} Prev</Text>
        </Pressable>
        <Text className="text-base font-semibold">Week of {weekStart.toDateString()}</Text>
        <Pressable className="px-3 py-2 rounded-xl border border-gray-300" onPress={() => onSelectDate(addWeeks(selectedDate, 1))}>
          <Text>Next {'>'}</Text>
        </Pressable>
      </View>

      <View className="flex-row justify-between">
        {days.map((d) => {
          const selected = isSameDay(d, selectedDate);
          return (
            <Pressable key={d.toISOString()} className={`px-2 py-2 rounded-xl ${selected ? 'bg-primary' : 'bg-muted'}`} onPress={() => onSelectDate(d)}>
              <Text className={selected ? 'text-white' : 'text-black'}>{formatDayLabel(d)}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
} 