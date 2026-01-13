import { supabase } from '../lib/supabase';
import type { Budget, CreateBudgetData } from '../types';

export const budgetApi = {
  // Add a budget item to a party
  async addBudgetItem(partyId: string, data: CreateBudgetData): Promise<Budget> {
    const { data: budget, error } = await supabase
      .from('budgets')
      .insert([{ ...data, party_id: partyId }])
      .select()
      .single();

    if (error) throw error;
    return budget;
  },

  // Delete a budget item
  async deleteBudgetItem(id: string): Promise<void> {
    const { error } = await supabase
      .from('budgets')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};
