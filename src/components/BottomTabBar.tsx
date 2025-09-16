import React from 'react';
import { View, Pressable, Text } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const TABS: { key: string; label: string; icon: [string, string] }[] = [
  { key: 'home', label: 'Home', icon: ['home-outline', 'home'] },
  { key: 'projects', label: 'Projects', icon: ['briefcase-outline', 'briefcase'] },
  { key: 'backlogs', label: 'Backlogs', icon: ['list-circle-outline', 'list-circle'] },
  { key: 'profile', label: 'Profile', icon: ['person-outline', 'person'] }
];

export default function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const focusedRoute = state.routes[state.index]?.name;

  const onPressTab = (name: string) => {
    navigation.navigate(name as never);
  };

  return (
    <View className="bg-white border-t border border-gray-200">
      <View className="flex-row items-center justify-around py-3">
        {TABS.slice(0, 2).map((tab) => {
          const focused = focusedRoute === tab.key;
          const [outline, solid] = tab.icon;
          return (
            <Pressable
              key={tab.key}
              accessibilityRole="button"
              onPress={() => onPressTab(tab.key)}
              className="items-center gap-1"
            >
              <Ionicons name={(focused ? (solid as any) : (outline as any))} size={22} color={focused ? '#2563eb' : '#6b7280'} />
              <Text className={focused ? 'text-primary text-xs' : 'text-textMuted text-xs'}>{tab.label}</Text>
            </Pressable>
          );
        })}

        <View className="w-14" />

        {TABS.slice(2).map((tab) => {
          const focused = focusedRoute === tab.key;
          const [outline, solid] = tab.icon;
          return (
            <Pressable
              key={tab.key}
              accessibilityRole="button"
              onPress={() => onPressTab(tab.key)}
              className="items-center gap-1"
            >
              <Ionicons name={(focused ? (solid as any) : (outline as any))} size={22} color={focused ? '#2563eb' : '#6b7280'} />
              <Text className={focused ? 'text-primary text-xs' : 'text-textMuted text-xs'}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        onPress={() => router.push('/add-task')}
        className="absolute left-1/2 -translate-x-1/2 -top-5 bg-primary rounded-full w-14 h-14 items-center justify-center shadow-card"
      >
        <Ionicons name="add" size={28} color="#fff" />
      </Pressable>
    </View>
  );
} 