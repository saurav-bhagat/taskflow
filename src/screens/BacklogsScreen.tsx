import React from 'react';
import { View, Text } from 'react-native';

export default function BacklogsScreen() {
  return (
    <View className="flex-1 bg-muted px-4 py-3">
      <Text className="text-2xl font-semibold mb-3">Backlogs</Text>
      <View className="bg-card rounded-2xl shadow-card p-4">
        <Text className="text-sm text-textMuted">Backlog tasks placeholder</Text>
      </View>
    </View>
  );
} 