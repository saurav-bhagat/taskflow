import React, { useMemo, useState } from 'react';
import { Modal, View, Text, Pressable, TextInput, FlatList } from 'react-native';
import type { Project } from '../api/projects';

type Props = {
  visible: boolean;
  projects: Project[];
  selectedProjectId?: string;
  onSelect: (id?: string) => void;
  onClose: () => void;
};

export default function ProjectSelect({ visible, projects, selectedProjectId, onSelect, onClose }: Props) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) => p.name.toLowerCase().includes(q));
  }, [projects, query]);

  const renderItem = ({ item }: { item: Project }) => {
    const isSelected = item._id === selectedProjectId;
    return (
      <Pressable
        className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200"
        onPress={() => {
          onSelect(item._id);
          onClose();
        }}
      >
        <Text className="text-base">{item.name}</Text>
        <View className={`w-5 h-5 rounded-full border ${isSelected ? 'border-primary' : 'border-gray-400'} items-center justify-center`}>
          {isSelected ? <View className="w-3 h-3 rounded-full bg-primary" /> : null}
        </View>
      </Pressable>
    );
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/40" onPress={onClose}>
        <View className="mt-auto bg-white rounded-t-2xl overflow-hidden">
          <View className="p-4 border-b border-gray-200">
            <Text className="text-lg font-semibold mb-2">Select project</Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search projects"
              className="border border-gray-300 rounded-xl px-3 py-2"
            />
          </View>

          <Pressable
            className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200"
            onPress={() => {
              onSelect(undefined);
              onClose();
            }}
          >
            <Text className="text-base">None</Text>
            <View className={`w-5 h-5 rounded-full border ${!selectedProjectId ? 'border-primary' : 'border-gray-400'} items-center justify-center`}>
              {!selectedProjectId ? <View className="w-3 h-3 rounded-full bg-primary" /> : null}
            </View>
          </Pressable>

          <FlatList
            data={filtered}
            keyExtractor={(item) => item._id}
            renderItem={renderItem}
            className="max-h-96"
          />

          <View className="p-3">
            <Pressable className="w-full py-3 rounded-xl border border-gray-300 items-center" onPress={onClose}>
              <Text>Close</Text>
            </Pressable>
          </View>
        </View>
      </Pressable>
    </Modal>
  );
} 