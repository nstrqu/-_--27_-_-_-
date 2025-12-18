/*
  # Restaurant Booking System Database Schema

  ## Overview
  This migration creates a complete database schema for a restaurant booking platform
  with table reservations, pre-ordering, and admin management capabilities.

  ## New Tables

  ### 1. `restaurants`
  Main restaurant information
  - `id` (uuid, primary key)
  - `name` (text) - Restaurant name
  - `slug` (text, unique) - URL-friendly identifier
  - `description` (text) - Full description
  - `short_description` (text) - Brief description for cards
  - `address` (text) - Physical address
  - `phone` (text) - Contact phone
  - `email` (text) - Contact email
  - `latitude` (numeric) - Map coordinates
  - `longitude` (numeric) - Map coordinates
  - `opening_hours` (jsonb) - Operating hours by day
  - `concept` (text) - Restaurant concept/theme
  - `cover_image` (text) - Main image URL
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. `restaurant_images`
  Gallery images for restaurants
  - `id` (uuid, primary key)
  - `restaurant_id` (uuid, foreign key)
  - `image_url` (text)
  - `display_order` (integer)
  - `created_at` (timestamptz)

  ### 3. `menu_categories`
  Categories for organizing menu items
  - `id` (uuid, primary key)
  - `restaurant_id` (uuid, foreign key)
  - `name` (text) - Category name (e.g., "Десерти", "Напої")
  - `display_order` (integer)
  - `created_at` (timestamptz)

  ### 4. `menu_items`
  Menu items/dishes
  - `id` (uuid, primary key)
  - `category_id` (uuid, foreign key)
  - `name` (text) - Dish name
  - `description` (text)
  - `price` (numeric) - Price in UAH
  - `image_url` (text)
  - `available` (boolean) - Currently available
  - `display_order` (integer)
  - `created_at` (timestamptz)

  ### 5. `tables`
  Restaurant tables with zones
  - `id` (uuid, primary key)
  - `restaurant_id` (uuid, foreign key)
  - `table_number` (text) - Display number
  - `seats` (integer) - Number of seats
  - `zone` (text) - Location (e.g., "Біля вікна", "Окрема кімната")
  - `position_x` (integer) - X coordinate on floor plan
  - `position_y` (integer) - Y coordinate on floor plan
  - `created_at` (timestamptz)

  ### 6. `bookings`
  Table reservations
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key to auth.users)
  - `restaurant_id` (uuid, foreign key)
  - `table_id` (uuid, foreign key)
  - `booking_date` (date) - Reservation date
  - `booking_time` (time) - Reservation time
  - `duration_hours` (integer) - Expected duration (default 2)
  - `guests` (integer) - Number of guests
  - `comment` (text) - Special requests
  - `status` (text) - Status: pending, confirmed, cancelled, completed
  - `payment_status` (text) - Payment status: none, partial, paid
  - `total_amount` (numeric) - Total if pre-ordered
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 7. `booking_items`
  Pre-ordered menu items for bookings
  - `id` (uuid, primary key)
  - `booking_id` (uuid, foreign key)
  - `menu_item_id` (uuid, foreign key)
  - `quantity` (integer)
  - `price_at_booking` (numeric) - Price snapshot
  - `created_at` (timestamptz)

  ### 8. `user_profiles`
  Extended user information
  - `id` (uuid, primary key, references auth.users)
  - `full_name` (text)
  - `phone` (text)
  - `role` (text) - Role: customer, restaurant_owner, admin
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 9. `restaurant_owners`
  Links restaurant owners to their restaurants
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key to auth.users)
  - `restaurant_id` (uuid, foreign key)
  - `created_at` (timestamptz)

  ### 10. `reviews`
  User reviews for restaurants
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key to auth.users)
  - `restaurant_id` (uuid, foreign key)
  - `booking_id` (uuid, foreign key, nullable)
  - `rating` (integer) - 1-5 stars
  - `comment` (text)
  - `created_at` (timestamptz)

  ### 11. `favorites`
  User's favorite restaurants
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key to auth.users)
  - `restaurant_id` (uuid, foreign key)
  - `created_at` (timestamptz)

  ## Security
  - All tables have RLS enabled
  - Policies are restrictive by default
  - Public read access for restaurants, menus, and tables
  - Authenticated users can create bookings
  - Users can only view/modify their own bookings
  - Restaurant owners can manage their restaurants
  - Admins have elevated permissions
*/

-- Create restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL DEFAULT '',
  short_description text NOT NULL DEFAULT '',
  address text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  latitude numeric,
  longitude numeric,
  opening_hours jsonb DEFAULT '{}',
  concept text NOT NULL DEFAULT '',
  cover_image text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create restaurant_images table
CREATE TABLE IF NOT EXISTS restaurant_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE NOT NULL,
  image_url text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create menu_categories table
CREATE TABLE IF NOT EXISTS menu_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create menu_items table
CREATE TABLE IF NOT EXISTS menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES menu_categories(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  price numeric NOT NULL DEFAULT 0,
  image_url text,
  available boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create tables table
CREATE TABLE IF NOT EXISTS tables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE NOT NULL,
  table_number text NOT NULL,
  seats integer NOT NULL DEFAULT 2,
  zone text NOT NULL DEFAULT '',
  position_x integer DEFAULT 0,
  position_y integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT 'customer',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE NOT NULL,
  table_id uuid REFERENCES tables(id) ON DELETE CASCADE NOT NULL,
  booking_date date NOT NULL,
  booking_time time NOT NULL,
  duration_hours integer DEFAULT 2,
  guests integer NOT NULL DEFAULT 1,
  comment text DEFAULT '',
  status text NOT NULL DEFAULT 'pending',
  payment_status text NOT NULL DEFAULT 'none',
  total_amount numeric DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create booking_items table
CREATE TABLE IF NOT EXISTS booking_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid REFERENCES bookings(id) ON DELETE CASCADE NOT NULL,
  menu_item_id uuid REFERENCES menu_items(id) ON DELETE CASCADE NOT NULL,
  quantity integer NOT NULL DEFAULT 1,
  price_at_booking numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create restaurant_owners table
CREATE TABLE IF NOT EXISTS restaurant_owners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, restaurant_id)
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE NOT NULL,
  booking_id uuid REFERENCES bookings(id) ON DELETE SET NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, restaurant_id)
);

-- Enable RLS on all tables
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE restaurant_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE tables ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE restaurant_owners ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- Policies for restaurants (public read)
CREATE POLICY "Anyone can view restaurants"
  ON restaurants FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Restaurant owners can update their restaurants"
  ON restaurants FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM restaurant_owners
      WHERE restaurant_owners.restaurant_id = restaurants.id
      AND restaurant_owners.user_id = auth.uid()
    )
  );

-- Policies for restaurant_images (public read)
CREATE POLICY "Anyone can view restaurant images"
  ON restaurant_images FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Restaurant owners can manage images"
  ON restaurant_images FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM restaurant_owners
      WHERE restaurant_owners.restaurant_id = restaurant_images.restaurant_id
      AND restaurant_owners.user_id = auth.uid()
    )
  );

-- Policies for menu_categories (public read)
CREATE POLICY "Anyone can view menu categories"
  ON menu_categories FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Restaurant owners can manage categories"
  ON menu_categories FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM restaurant_owners
      WHERE restaurant_owners.restaurant_id = menu_categories.restaurant_id
      AND restaurant_owners.user_id = auth.uid()
    )
  );

-- Policies for menu_items (public read)
CREATE POLICY "Anyone can view menu items"
  ON menu_items FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Restaurant owners can manage menu items"
  ON menu_items FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM menu_categories mc
      JOIN restaurant_owners ro ON ro.restaurant_id = mc.restaurant_id
      WHERE mc.id = menu_items.category_id
      AND ro.user_id = auth.uid()
    )
  );

-- Policies for tables (public read)
CREATE POLICY "Anyone can view tables"
  ON tables FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Restaurant owners can manage tables"
  ON tables FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM restaurant_owners
      WHERE restaurant_owners.restaurant_id = tables.restaurant_id
      AND restaurant_owners.user_id = auth.uid()
    )
  );

-- Policies for user_profiles
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Policies for bookings
CREATE POLICY "Users can view own bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Restaurant owners can view their restaurant bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM restaurant_owners
      WHERE restaurant_owners.restaurant_id = bookings.restaurant_id
      AND restaurant_owners.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create bookings"
  ON bookings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings"
  ON bookings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Restaurant owners can update their restaurant bookings"
  ON bookings FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM restaurant_owners
      WHERE restaurant_owners.restaurant_id = bookings.restaurant_id
      AND restaurant_owners.user_id = auth.uid()
    )
  );

-- Policies for booking_items
CREATE POLICY "Users can view own booking items"
  ON booking_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM bookings
      WHERE bookings.id = booking_items.booking_id
      AND bookings.user_id = auth.uid()
    )
  );

CREATE POLICY "Restaurant owners can view their restaurant booking items"
  ON booking_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM bookings b
      JOIN restaurant_owners ro ON ro.restaurant_id = b.restaurant_id
      WHERE b.id = booking_items.booking_id
      AND ro.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create booking items"
  ON booking_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM bookings
      WHERE bookings.id = booking_items.booking_id
      AND bookings.user_id = auth.uid()
    )
  );

-- Policies for restaurant_owners
CREATE POLICY "Users can view own restaurant ownerships"
  ON restaurant_owners FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Policies for reviews
CREATE POLICY "Anyone can view reviews"
  ON reviews FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can create reviews"
  ON reviews FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews"
  ON reviews FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reviews"
  ON reviews FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Policies for favorites
CREATE POLICY "Users can view own favorites"
  ON favorites FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create favorites"
  ON favorites FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorites"
  ON favorites FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_restaurants_slug ON restaurants(slug);
CREATE INDEX IF NOT EXISTS idx_restaurant_images_restaurant_id ON restaurant_images(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_menu_categories_restaurant_id ON menu_categories(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_menu_items_category_id ON menu_items(category_id);
CREATE INDEX IF NOT EXISTS idx_tables_restaurant_id ON tables(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_restaurant_id ON bookings(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_bookings_date_time ON bookings(booking_date, booking_time);
CREATE INDEX IF NOT EXISTS idx_booking_items_booking_id ON booking_items(booking_id);
CREATE INDEX IF NOT EXISTS idx_restaurant_owners_user_id ON restaurant_owners(user_id);
CREATE INDEX IF NOT EXISTS idx_restaurant_owners_restaurant_id ON restaurant_owners(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_reviews_restaurant_id ON reviews(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);