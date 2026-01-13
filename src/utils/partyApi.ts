import { supabase } from '../lib/supabase';
import type { Party, CreatePartyData, PartyWithDetails } from '../types';

export const partyApi = {
  // Get all parties for the current user
  async getUserParties(): Promise<Party[]> {
    const { data, error } = await supabase
      .from('parties')
      .select('*')
      .order('date', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  // Get a single party with all related data
  async getPartyById(id: string): Promise<PartyWithDetails | null> {
    const { data: party, error: partyError } = await supabase
      .from('parties')
      .select('*')
      .eq('id', id)
      .single();

    if (partyError) throw partyError;
    if (!party) return null;

    // Fetch related data
    const [guests, tasks, budgets] = await Promise.all([
      supabase.from('guests').select('*').eq('party_id', id).order('created_at'),
      supabase.from('tasks').select('*').eq('party_id', id).order('created_at'),
      supabase.from('budgets').select('*').eq('party_id', id).order('created_at'),
    ]);

    return {
      ...party,
      guests: guests.data || [],
      tasks: tasks.data || [],
      budgets: budgets.data || [],
    };
  },

  // Create a new party
  async createParty(data: CreatePartyData): Promise<Party> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data: party, error } = await supabase
      .from('parties')
      .insert([{ ...data, user_id: user.id }])
      .select()
      .single();

    if (error) throw error;
    return party;
  },

  // Update a party
  async updateParty(id: string, data: Partial<CreatePartyData>): Promise<Party> {
    const { data: party, error } = await supabase
      .from('parties')
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return party;
  },

  // Delete a party (cascades to guests, tasks, budgets)
  async deleteParty(id: string): Promise<void> {
    const { error } = await supabase
      .from('parties')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};
