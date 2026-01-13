import { supabase } from '../lib/supabase';
import type { Task, CreateTaskData } from '../types';

export const taskApi = {
  // Add a task to a party
  async addTask(partyId: string, data: CreateTaskData): Promise<Task> {
    const { data: task, error } = await supabase
      .from('tasks')
      .insert([{ ...data, party_id: partyId }])
      .select()
      .single();

    if (error) throw error;
    return task;
  },

  // Toggle task completion
  async toggleTaskCompletion(id: string, completed: boolean): Promise<Task> {
    const { data: task, error } = await supabase
      .from('tasks')
      .update({ completed })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return task;
  },

  // Delete a task
  async deleteTask(id: string): Promise<void> {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};
