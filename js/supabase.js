import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://dqlcuxgiskjoambnifqk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxbGN1eGdpc2tqb2FtYm5pZnFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc4NTc2MzQsImV4cCI6MjA3MzQzMzYzNH0.-tgk2I6IevPaZHAtecrKAICJnSh1PnjvEEAA54YnQgQ';
const supabase = createClient(supabaseUrl, supabaseKey);

export { supabase };