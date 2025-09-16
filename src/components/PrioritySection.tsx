import React from 'react';
import { View, Text } from 'react-native';
import type { WorkItem } from '../api/workItems';
import TaskItemRow from './TaskItemRow';

type Props = {
  title: string;
  items: WorkItem[];
  onToggleDone?: (id: string) => void;
};

export default function PrioritySection({ title, items, onToggleDone }: Props) {
  return (
    <View className="mt-4 bg-card rounded-2xl shadow-card p-4">
      <Text className="font-semibold mb-2">{title}</Text>
      {items.length === 0 ? (
        <Text className="text-sm text-textMuted">No tasks yet</Text>
      ) : (
        <View>
          {items.map((it) => (
            <TaskItemRow key={it._id} item={it} onToggleDone={onToggleDone} />
          ))}
        </View>
      )}
    </View>
  );
} 