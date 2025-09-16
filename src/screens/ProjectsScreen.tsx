import React from 'react';
import { View, Text } from 'react-native';

export default function ProjectsScreen() {
  return (
    <View className="flex-1 bg-muted px-4 py-3">
      <Text className="text-2xl font-semibold mb-3">Projects</Text>
      <View className="bg-card rounded-2xl shadow-card p-4">
        <Text className="text-sm text-textMuted">Projects list placeholder</Text>
      </View>
    </View>
  );
} 