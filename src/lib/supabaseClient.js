import { createClient } from '@supabase/supabase-js'

// We use these directly so we don't have to worry about .env files not loading
const supabaseUrl = 'https://gwwjqmhnrfzovnsywmwg.supabase.co';
const supabaseKey = 'sb_publishable_uCUhnl6f07Cdnf1tZfEoow_wUQNPI_2';

if (!supabaseUrl || !supabaseKey) {
    console.error("Supabase keys are missing!");
}

// 2. Create the Client
export const supabase = createClient(supabaseUrl, supabaseKey);

// 3. Your Helper Function (Now exported for use)
export const getParkingSpots = async () => {
  const { data, error } = await supabase
    .from('parking_spots')
    .select('*');
  
  if (error) {
    console.error("Error fetching spots:", error);
    return [];
  }
  return data;
};