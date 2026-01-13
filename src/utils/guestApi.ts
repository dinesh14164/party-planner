import { supabase } from '../lib/supabase';
import type { Guest, CreateGuestData } from '../types';

export const guestApi = {
  // Add a guest to a party
  async addGuest(partyId: string, data: CreateGuestData): Promise<Guest> {
    const { data: guest, error } = await supabase
      .from('guests')
      .insert([{ ...data, party_id: partyId }])
      .select()
      .single();

    if (error) throw error;
    return guest;
  },

  // Update guest status
  async updateGuestStatus(id: string, status: 'invited' | 'accepted' | 'declined'): Promise<Guest> {
    const { data: guest, error } = await supabase
      .from('guests')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return guest;
  },

  // Delete a guest
  async deleteGuest(id: string): Promise<void> {
    const { error } = await supabase
      .from('guests')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};
