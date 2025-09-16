import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import { useProjects } from '../src/hooks/useProjects';
import { useCreateWorkItem } from '../src/hooks/useCreateWorkItem';
import { createProject } from '../src/api/projects';
import ProjectSelect from '../src/components/ProjectSelect';

export default function AddTaskModal() {
  const router = useRouter();
  const { data: projects, loading: projectsLoading, error: projectsError, refetch } = useProjects();
  const { mutate, loading } = useCreateWorkItem();

  const [title, setTitle] = useState('');
  const [itemKind, setItemKind] = useState<'task' | 'reminder'>('task');
  const [status, setStatus] = useState<'backlog' | 'planned'>('backlog');
  const [projectId, setProjectId] = useState<string | undefined>(undefined);
  const [importance, setImportance] = useState<number>(3);
  const [estimateMinutes, setEstimateMinutes] = useState<string>('');
  const [tags, setTags] = useState<string>('');
  const [dueDate, setDueDate] = useState<Date | undefined>(undefined);
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  const [showCreateProject, setShowCreateProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [creatingProject, setCreatingProject] = useState(false);

  const [projectModalOpen, setProjectModalOpen] = useState(false);

  const canSave = useMemo(() => title.trim().length > 0, [title]);

  const onSubmit = async () => {
    if (!canSave) return;
    const dueAt = dueDate ? dueDate.toISOString() : undefined;
    const est = estimateMinutes ? Number(estimateMinutes) : undefined;
    const parsedTags = tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : undefined;
    const res = await mutate({
      title: title.trim(),
      itemKind,
      status,
      projectId,
      dueAt,
      importance,
      estimateMinutes: est,
      tags: parsedTags
    });
    if (res) router.back();
  };

  const onCreateProject = async () => {
    const name = newProjectName.trim();
    if (!name) return;
    try {
      setCreatingProject(true);
      const p = await createProject({ name });
      setProjectId(p._id);
      setShowCreateProject(false);
      setNewProjectName('');
      await refetch();
    } finally {
      setCreatingProject(false);
    }
  };

  const selectedProjectName = useMemo(() => {
    if (!projectId) return 'None';
    const p = (projects || []).find((x) => x._id === projectId);
    return p ? p.name : 'None';
  }, [projectId, projects]);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
      <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
        <Text className="text-xl font-semibold mb-3">Add Task</Text>

        <Text className="text-sm mb-1">Title</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Task title"
          className="border border-gray-300 rounded-xl px-3 py-2 mb-3"
        />

        <Text className="text-sm mb-1">Type</Text>
        <View className="flex-row gap-2 mb-3">
          {(['task', 'reminder'] as const).map((k) => (
            <Pressable
              key={k}
              className={`px-3 py-2 rounded-xl border ${itemKind === k ? 'bg-primary border-primary' : 'border-gray-300'}`}
              onPress={() => setItemKind(k)}
            >
              <Text className={itemKind === k ? 'text-white' : 'text-black'}>{k}</Text>
            </Pressable>
          ))}
        </View>

        <Text className="text-sm mb-1">Status</Text>
        <View className="flex-row gap-2 mb-3">
          {(['backlog', 'planned'] as const).map((s) => (
            <Pressable
              key={s}
              className={`px-3 py-2 rounded-xl border ${status === s ? 'bg-primary border-primary' : 'border-gray-300'}`}
              onPress={() => setStatus(s)}
            >
              <Text className={status === s ? 'text-white' : 'text-black'}>{s}</Text>
            </Pressable>
          ))}
        </View>

        <Text className="text-sm mb-1">Project</Text>
        {projectsLoading ? (
          <Text className="text-sm text-textMuted mb-2">Loading projects…</Text>
        ) : projectsError ? (
          <Text className="text-sm text-red-500 mb-2">Failed to load projects. You can still create a task without a project.</Text>
        ) : !projects || projects.length === 0 ? (
          <View className="mb-3">
            <Text className="text-sm text-textMuted mb-2">No projects yet.</Text>
            {!showCreateProject ? (
              <Pressable className="px-3 py-2 rounded-xl border border-gray-300 w-40" onPress={() => setShowCreateProject(true)}>
                <Text>Create project</Text>
              </Pressable>
            ) : (
              <View className="mt-2">
                <TextInput
                  value={newProjectName}
                  onChangeText={setNewProjectName}
                  placeholder="Project name"
                  className="border border-gray-300 rounded-xl px-3 py-2 mb-2"
                />
                <View className="flex-row gap-2">
                  <Pressable className="px-3 py-2 rounded-xl border border-gray-300" disabled={creatingProject} onPress={() => setShowCreateProject(false)}>
                    <Text>Cancel</Text>
                  </Pressable>
                  <Pressable className="px-3 py-2 rounded-xl bg-primary" disabled={creatingProject || !newProjectName.trim()} onPress={onCreateProject}>
                    {creatingProject ? <ActivityIndicator color="#fff" /> : <Text className="text-white">Save</Text>}
                  </Pressable>
                </View>
              </View>
            )}
          </View>
        ) : (
          <>
            <Pressable className="border border-gray-300 rounded-xl px-3 py-3 mb-3" onPress={() => setProjectModalOpen(true)}>
              <Text>{selectedProjectName}</Text>
            </Pressable>
            <ProjectSelect
              visible={projectModalOpen}
              projects={projects}
              selectedProjectId={projectId}
              onSelect={(id) => setProjectId(id)}
              onClose={() => setProjectModalOpen(false)}
            />
          </>
        )}

        <Text className="text-sm mb-1">Due date & time</Text>
        <View className="flex-row gap-2 mb-3">
          <Pressable className="px-3 py-2 rounded-xl border border-gray-300" onPress={() => setShowDate(true)}>
            <Text>{dueDate ? dueDate.toDateString() : 'Pick date'}</Text>
          </Pressable>
          <Pressable className="px-3 py-2 rounded-xl border border-gray-300" onPress={() => setShowTime(true)}>
            <Text>{dueDate ? dueDate.toLocaleTimeString() : 'Pick time'}</Text>
          </Pressable>
        </View>
        {showDate && (
          <DateTimePicker
            value={dueDate || new Date()}
            mode="date"
            onChange={(_, d) => {
              setShowDate(false);
              if (d) {
                const current = dueDate || new Date();
                const merged = new Date(d);
                if (dueDate) merged.setHours(current.getHours(), current.getMinutes(), 0, 0);
                setDueDate(merged);
              }
            }}
          />
        )}
        {showTime && (
          <DateTimePicker
            value={dueDate || new Date()}
            mode="time"
            onChange={(_, d) => {
              setShowTime(false);
              if (d) {
                const base = dueDate || new Date();
                const merged = new Date(base);
                merged.setHours(d.getHours(), d.getMinutes(), 0, 0);
                setDueDate(merged);
              }
            }}
          />
        )}

        <Text className="text-sm mb-1">Importance (1-5)</Text>
        <View className="flex-row gap-2 mb-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Pressable
              key={i}
              className={`w-10 py-2 rounded-xl border ${importance === i ? 'bg-primary border-primary' : 'border-gray-300'}`}
              onPress={() => setImportance(i)}
            >
              <Text className={`text-center ${importance === i ? 'text-white' : 'text-black'}`}>{i}</Text>
            </Pressable>
          ))}
        </View>

        <Text className="text-sm mb-1">Estimate (minutes)</Text>
        <TextInput
          value={estimateMinutes}
          onChangeText={setEstimateMinutes}
          keyboardType="numeric"
          placeholder="e.g. 30"
          className="border border-gray-300 rounded-xl px-3 py-2 mb-3"
        />

        <Text className="text-sm mb-1">Tags (comma-separated)</Text>
        <TextInput
          value={tags}
          onChangeText={setTags}
          placeholder="e.g. frontend,landing"
          className="border border-gray-300 rounded-xl px-3 py-2 mb-6"
        />

        <View className="flex-row justify-end gap-3 mb-4">
          <Pressable className="px-4 py-3 rounded-xl border border-gray-300" disabled={loading} onPress={() => router.back()}>
            <Text>Cancel</Text>
          </Pressable>
          <Pressable
            className={`px-4 py-3 rounded-xl ${canSave ? 'bg-primary' : 'bg-gray-300'}`}
            disabled={!canSave || loading}
            onPress={onSubmit}
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white">Save</Text>}
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
} 