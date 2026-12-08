
const SUPABASE_URL = "https://iuzgckadqmeoyvdscrsq.supabase.co";

const SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml1emdja2FkcW1lb3l2ZHNjcnNxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3MzQxNzksImV4cCI6MjExMjMxMDE3OX0.WAU-Z1dwYYPVoJGa9R2H3fEpSrLNOd7inUypFgF-bQE

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
