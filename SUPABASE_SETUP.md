# Supabase Setup Guide

This guide will help you set up the Supabase backend for the Party Planner application.

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in:
   - **Project Name**: party-planner
   - **Database Password**: (create a strong password)
   - **Region**: (choose closest to you)
5. Click "Create new project"

## 2. Get Your Project Credentials

Once your project is ready:

1. Go to **Project Settings** → **API**
2. Copy the following values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGc....` (long string)
3. Add these to your `.env` file:
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGc....
   ```

## 3. Run Database Migration

Go to the **SQL Editor** in your Supabase dashboard and run the following SQL script:

```sql
-- ============================================
-- PARTY PLANNER DATABASE SCHEMA
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLES
-- ============================================

-- Parties table
CREATE TABLE parties (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  date TIMESTAMPTZ NOT NULL,
  location TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Guests table
CREATE TABLE guests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  party_id UUID NOT NULL REFERENCES parties(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT,
  status TEXT NOT NULL CHECK (status IN ('invited', 'accepted', 'declined')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tasks table
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  party_id UUID NOT NULL REFERENCES parties(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Budgets table
CREATE TABLE budgets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  party_id UUID NOT NULL REFERENCES parties(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  amount NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_parties_user_id ON parties(user_id);
CREATE INDEX idx_guests_party_id ON guests(party_id);
CREATE INDEX idx_tasks_party_id ON tasks(party_id);
CREATE INDEX idx_budgets_party_id ON budgets(party_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE parties ENABLE ROW LEVEL SECURITY;
ALTER TABLE guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE budgets ENABLE ROW LEVEL SECURITY;

-- ============================================
-- PARTIES POLICIES
-- ============================================

-- Users can view only their own parties
CREATE POLICY "Users can view own parties"
  ON parties FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own parties
CREATE POLICY "Users can insert own parties"
  ON parties FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own parties
CREATE POLICY "Users can update own parties"
  ON parties FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can delete their own parties
CREATE POLICY "Users can delete own parties"
  ON parties FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- GUESTS POLICIES
-- ============================================

-- Users can view guests for their parties
CREATE POLICY "Users can view guests for own parties"
  ON guests FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = guests.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- Users can insert guests for their parties
CREATE POLICY "Users can insert guests for own parties"
  ON guests FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = guests.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- Users can update guests for their parties
CREATE POLICY "Users can update guests for own parties"
  ON guests FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = guests.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- Users can delete guests for their parties
CREATE POLICY "Users can delete guests for own parties"
  ON guests FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = guests.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- ============================================
-- TASKS POLICIES
-- ============================================

-- Users can view tasks for their parties
CREATE POLICY "Users can view tasks for own parties"
  ON tasks FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = tasks.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- Users can insert tasks for their parties
CREATE POLICY "Users can insert tasks for own parties"
  ON tasks FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = tasks.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- Users can update tasks for their parties
CREATE POLICY "Users can update tasks for own parties"
  ON tasks FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = tasks.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- Users can delete tasks for their parties
CREATE POLICY "Users can delete tasks for own parties"
  ON tasks FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = tasks.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- ============================================
-- BUDGETS POLICIES
-- ============================================

-- Users can view budgets for their parties
CREATE POLICY "Users can view budgets for own parties"
  ON budgets FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = budgets.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- Users can insert budgets for their parties
CREATE POLICY "Users can insert budgets for own parties"
  ON budgets FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = budgets.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- Users can update budgets for their parties
CREATE POLICY "Users can update budgets for own parties"
  ON budgets FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = budgets.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- Users can delete budgets for their parties
CREATE POLICY "Users can delete budgets for own parties"
  ON budgets FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM parties
      WHERE parties.id = budgets.party_id
      AND parties.user_id = auth.uid()
    )
  );

-- ============================================
-- FUNCTIONS AND TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_parties_updated_at
  BEFORE UPDATE ON parties
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_guests_updated_at
  BEFORE UPDATE ON guests
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tasks_updated_at
  BEFORE UPDATE ON tasks
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_budgets_updated_at
  BEFORE UPDATE ON budgets
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

### 3.1 Google Maps Location Migration (Optional but Recommended)

If you want to use the Google Maps location picker feature, run this additional migration:

```sql
-- Add new columns for Google Maps location data
ALTER TABLE parties
  ADD COLUMN IF NOT EXISTS location_name TEXT,
  ADD COLUMN IF NOT EXISTS location_address TEXT,
  ADD COLUMN IF NOT EXISTS location_lat DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS location_lng DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS location_place_id TEXT;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_parties_location_coords ON parties(location_lat, location_lng);
CREATE INDEX IF NOT EXISTS idx_parties_location_place_id ON parties(location_place_id);

-- Add validation constraints
ALTER TABLE parties
  ADD CONSTRAINT check_valid_latitude 
    CHECK (location_lat IS NULL OR (location_lat >= -90 AND location_lat <= 90));

ALTER TABLE parties
  ADD CONSTRAINT check_valid_longitude 
    CHECK (location_lng IS NULL OR (location_lng >= -180 AND location_lng <= 180));
```

You'll also need to add your Google Maps API key to `.env`:
```
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```


## 4. Configure Authentication

1. Go to **Authentication** → **Providers**
2. **Email**: Should already be enabled
3. **Google OAuth** (optional):
   - Toggle "Google" provider
   - Add your Google OAuth credentials
   - Follow Supabase instructions for Google OAuth setup

## 5. Test the Setup

Run these test queries in the SQL Editor to verify everything works:

```sql
-- Test: Create a test user (you'll normally sign up through the app)
-- This is just to verify the schema works

-- View all parties for the current user (should be empty at first)
SELECT * FROM parties WHERE user_id = auth.uid();

-- Test party insertion (will only work when authenticated)
INSERT INTO parties (user_id, title, date, location)
VALUES (auth.uid(), 'Test Party', NOW() + INTERVAL '7 days', 'Test Location');
```

## 6. Security Verification

Test RLS policies by:

1. Creating a test account
2. Creating a party
3. Trying to access another user's party by ID (should fail)

## Troubleshooting

### Issue: Cannot insert data
- Verify you're authenticated in the SQL Editor
- Check that RLS policies are correct
- Ensure your user ID matches auth.uid()

### Issue: Relations don't exist
- Make sure you ran the entire migration script
- Check for any error messages in the SQL Editor

### Issue: Auth not working
- Verify environment variables are set correctly
- Check that VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY match your project
- Restart your dev server after changing .env

## Next Steps

Once your database is set up:

1. Update `.env` with your Supabase credentials
2. Restart your development server: `npm run dev`
3. The app will now be connected to your Supabase backend!
