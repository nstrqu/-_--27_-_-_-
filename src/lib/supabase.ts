import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      restaurants: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          short_description: string;
          address: string;
          phone: string;
          email: string;
          latitude: number | null;
          longitude: number | null;
          opening_hours: Record<string, any>;
          concept: string;
          cover_image: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      tables: {
        Row: {
          id: string;
          restaurant_id: string;
          table_number: string;
          seats: number;
          zone: string;
          position_x: number;
          position_y: number;
          created_at: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          user_id: string;
          restaurant_id: string;
          table_id: string;
          booking_date: string;
          booking_time: string;
          duration_hours: number;
          guests: number;
          comment: string;
          status: string;
          payment_status: string;
          total_amount: number;
          created_at: string;
          updated_at: string;
        };
      };
      menu_items: {
        Row: {
          id: string;
          category_id: string;
          name: string;
          description: string;
          price: number;
          image_url: string | null;
          available: boolean;
          display_order: number;
          created_at: string;
        };
      };
    };
  };
};
