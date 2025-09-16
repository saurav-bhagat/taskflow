import { useState } from 'react';
import { Alert } from 'react-native';
import { createWorkItem, CreateWorkItemInput, WorkItem } from '../api/workItems';

export function useCreateWorkItem() {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = async (input: CreateWorkItemInput): Promise<WorkItem | null> => {
    setLoading(true);
    setError(null);
    try {
      const res = await createWorkItem(input);
      Alert.alert('Success', 'Task created successfully');
      return res;
    } catch (e) {
      const err = e as Error;
      setError(err);
      Alert.alert('Error', err.message || 'Failed to create task');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, mutate };
} 