import React from 'react';
import { View, Text, Pressable } from 'react-native';
import type { WorkItem } from '../api/workItems';

type Props = {
  item: WorkItem;
  onToggleDone?: (id: string) => void;
};

export default function TaskItemRow({ item, onToggleDone }: Props) {
  const isDone = item.status === 'done';
  return (
    <View className="flex-row items-center justify-between py-3">
      <View className="flex-1 pr-3">
        <Text className={`text-base ${isDone ? 'text-textMuted line-through' : ''}`}>{item.title}</Text>
        {item.dueAt ? <Text className="text-xs text-textMuted">Due {new Date(item.dueAt).toLocaleString()}</Text> : null}
      </View>
      <Pressable
        className={`px-3 py-2 rounded-xl ${isDone ? 'bg-gray-300' : 'bg-primary'}`}
        onPress={() => onToggleDone?.(item._id)}
      >
        <Text className="text-white">{isDone ? 'Undo' : 'Done'}</Text>
      </Pressable>
    </View>
  );
} 