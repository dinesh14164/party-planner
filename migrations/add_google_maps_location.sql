-- Google Maps Location Migration
-- Add new location fields to parties table for structured geographic data

-- Add new columns for Google Maps location data
ALTER TABLE parties
  ADD COLUMN IF NOT EXISTS location_name TEXT,
  ADD COLUMN IF NOT EXISTS location_address TEXT,
  ADD COLUMN IF NOT EXISTS location_lat DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS location_lng DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS location_place_id TEXT;

-- Create index on coordinates for potential future geospatial queries
CREATE INDEX IF NOT EXISTS idx_parties_location_coords 
  ON parties(location_lat, location_lng);

-- Create index on place_id for lookups
CREATE INDEX IF NOT EXISTS idx_parties_location_place_id 
  ON parties(location_place_id);

-- Add check constraints to ensure valid coordinates
ALTER TABLE parties
  ADD CONSTRAINT check_valid_latitude 
    CHECK (location_lat IS NULL OR (location_lat >= -90 AND location_lat <= 90));

ALTER TABLE parties
  ADD CONSTRAINT check_valid_longitude 
    CHECK (location_lng IS NULL OR (location_lng >= -180 AND location_lng <= 180));

-- Optional: Migrate existing location data to location_address
-- Uncomment if you want to automatically migrate old text locations
-- UPDATE parties 
-- SET location_address = location 
-- WHERE location_address IS NULL AND location IS NOT NULL AND location != '';

COMMENT ON COLUMN parties.location IS 'Deprecated: Use location_name and location_address instead';
COMMENT ON COLUMN parties.location_name IS 'Name of the location (e.g., venue name)';
COMMENT ON COLUMN parties.location_address IS 'Full formatted address';
COMMENT ON COLUMN parties.location_lat IS 'Latitude coordinate';
COMMENT ON COLUMN parties.location_lng IS 'Longitude coordinate';
COMMENT ON COLUMN parties.location_place_id IS 'Google Maps Place ID for reference';
