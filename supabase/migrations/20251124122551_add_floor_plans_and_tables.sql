/*
  # Add floor plans and table management system

  1. New Tables
    - `floor_plans` - Store floor/section information for each restaurant
    - `restaurant_tables` - Individual tables with positions and capacity
    - `table_bookings` - Track table reservations

  2. Changes
    - Floor plans for each restaurant location
    - Multiple tables per floor with visual layout
    - Booking status tracking (available, booked, occupied)

  3. Security
    - Enable RLS on all new tables
    - Public read access for available tables
    - Authenticated users can book tables
*/

-- Create floor_plans table
CREATE TABLE IF NOT EXISTS floor_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  name text NOT NULL,
  floor_number integer NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE floor_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Floor plans are viewable by all"
  ON floor_plans FOR SELECT
  TO public
  USING (true);

-- Create restaurant_tables table
CREATE TABLE IF NOT EXISTS restaurant_tables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  floor_plan_id uuid NOT NULL REFERENCES floor_plans(id) ON DELETE CASCADE,
  table_number integer NOT NULL,
  capacity integer NOT NULL DEFAULT 2,
  position_x integer NOT NULL,
  position_y integer NOT NULL,
  width integer NOT NULL DEFAULT 80,
  height integer NOT NULL DEFAULT 60,
  features text[] DEFAULT ARRAY[]::text[],
  created_at timestamptz DEFAULT now()
);

ALTER TABLE restaurant_tables ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Tables are viewable by all"
  ON restaurant_tables FOR SELECT
  TO public
  USING (true);

-- Create table_bookings table
CREATE TABLE IF NOT EXISTS table_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  table_id uuid NOT NULL REFERENCES restaurant_tables(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  booking_date date NOT NULL,
  time_start time NOT NULL,
  time_end time NOT NULL,
  guest_count integer NOT NULL,
  status text DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled')),
  guest_name text,
  guest_phone text,
  guest_email text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE table_bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view bookings for current/future dates"
  ON table_bookings FOR SELECT
  TO public
  USING (booking_date >= CURRENT_DATE);

CREATE POLICY "Authenticated users can create bookings"
  ON table_bookings FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update own bookings"
  ON table_bookings FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid() OR user_id IS NULL)
  WITH CHECK (user_id = auth.uid() OR user_id IS NULL);

CREATE POLICY "Users can delete own bookings"
  ON table_bookings FOR DELETE
  TO authenticated
  USING (user_id = auth.uid() OR user_id IS NULL);

-- Create indexes
CREATE INDEX idx_floor_plans_restaurant_id ON floor_plans(restaurant_id);
CREATE INDEX idx_restaurant_tables_floor_plan_id ON restaurant_tables(floor_plan_id);
CREATE INDEX idx_table_bookings_table_id ON table_bookings(table_id);
CREATE INDEX idx_table_bookings_booking_date ON table_bookings(booking_date);
