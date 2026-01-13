// Database table types
export type Party = {
  id: string;
  user_id: string;
  title: string;
  date: string;
  location: string; // Deprecated - kept for backward compatibility
  location_name: string | null;
  location_address: string | null;
  location_lat: number | null;
  location_lng: number | null;
  location_place_id: string | null;
  created_at: string;
  updated_at: string;
};

export type Guest = {
  id: string;
  party_id: string;
  name: string;
  phone: string | null;
  status: 'invited' | 'accepted' | 'declined';
  created_at: string;
  updated_at: string;
};

export type Task = {
  id: string;
  party_id: string;
  title: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
};

export type Budget = {
  id: string;
  party_id: string;
  category: string;
  amount: number;
  created_at: string;
  updated_at: string;
};

// Combined party data with related entities
export type PartyWithDetails = Party & {
  guests: Guest[];
  tasks: Task[];
  budgets: Budget[];
};

// Form types
export type CreatePartyData = {
  title: string;
  date: string;
  location: string; // Keep for backward compatibility
  location_name?: string;
  location_address?: string;
  location_lat?: number;
  location_lng?: number;
  location_place_id?: string;
};

export type CreateGuestData = {
  name: string;
  phone: string;
  status: 'invited' | 'accepted' | 'declined';
};

export type CreateTaskData = {
  title: string;
};

export type CreateBudgetData = {
  category: string;
  amount: number;
};

// Auth types
export type User = {
  id: string;
  email: string;
};
