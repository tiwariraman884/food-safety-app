-- Create group_posts table for group activities
CREATE TABLE public.group_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_name TEXT NOT NULL,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  username TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.group_posts ENABLE ROW LEVEL SECURITY;

-- Policies for group_posts
-- Anyone can view posts (for now, can be restricted to members only later)
CREATE POLICY "Anyone can view group posts" ON group_posts
  FOR SELECT TO authenticated USING (true);

-- Only authenticated users can create posts
CREATE POLICY "Authenticated users can create posts" ON group_posts
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

-- Users can update their own posts
CREATE POLICY "Users can update their own posts" ON group_posts
  FOR UPDATE TO authenticated USING (auth.uid() = user_id);

-- Users can delete their own posts
CREATE POLICY "Users can delete their own posts" ON group_posts
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Create indexes for faster queries
CREATE INDEX idx_group_posts_group_name ON group_posts(group_name);
CREATE INDEX idx_group_posts_user_id ON group_posts(user_id);
CREATE INDEX idx_group_posts_created_at ON group_posts(created_at DESC);

-- Insert sample posts for each group
INSERT INTO public.group_posts (group_name, user_id, username, title, content) VALUES
  ('Diabetes Support Community', (SELECT id FROM profiles LIMIT 1), 'HealthHub Admin', 'Welcome to Diabetes Support Community!', 'Welcome everyone! This is a safe space to share your experiences with diabetes management. Feel free to ask questions, share tips, and support each other on this journey.'),
  ('Diabetes Support Community', (SELECT id FROM profiles LIMIT 1), 'HealthHub Admin', 'Tips for Managing Blood Sugar Levels', 'Here are some helpful tips: 1) Monitor your blood sugar regularly, 2) Maintain a consistent meal schedule, 3) Stay physically active, 4) Stay hydrated, 5) Manage stress levels. What tips have worked for you?'),
  ('Heart Health Warriors', (SELECT id FROM profiles LIMIT 1), 'HealthHub Admin', 'Welcome to Heart Health Warriors!', 'This community is dedicated to supporting individuals with heart conditions. Share your journey, learn from others, and find encouragement as we work together towards better heart health.'),
  ('Heart Health Warriors', (SELECT id FROM profiles LIMIT 1), 'HealthHub Admin', 'Heart-Healthy Exercise Routines', 'Regular exercise is crucial for heart health. Start with low-impact activities like walking, swimming, or cycling. Always consult your doctor before starting a new exercise routine. What activities do you enjoy?'),
  ('Food Allergy Parents Network', (SELECT id FROM profiles LIMIT 1), 'HealthHub Admin', 'Welcome Parents!', 'Welcome to our supportive community of parents managing children with food allergies. Share your experiences, ask questions, and find comfort in knowing you are not alone in this journey.'),
  ('Food Allergy Parents Network', (SELECT id FROM profiles LIMIT 1), 'HealthHub Admin', 'School Lunch Safety Tips', 'Preparing safe school lunches can be challenging. Here are some tips: Use dedicated lunch boxes, label everything clearly, communicate with teachers, and teach your child about their allergies. What strategies work for your family?'),
  ('Digestive Health Support', (SELECT id FROM profiles LIMIT 1), 'HealthHub Admin', 'Welcome to Digestive Health Support!', 'This group provides support for those dealing with IBS, Crohn''s, celiac disease, and other digestive conditions. Share your experiences and learn from others who understand what you are going through.'),
  ('Cancer Nutrition Support', (SELECT id FROM profiles LIMIT 1), 'HealthHub Admin', 'Welcome to Cancer Nutrition Support!', 'Nutrition plays a vital role during cancer treatment and recovery. This community is here to provide guidance, share recipes, and offer support throughout your journey.'),
  ('Mental Health & Nutrition', (SELECT id FROM profiles LIMIT 1), 'HealthHub Admin', 'Welcome to Mental Health & Nutrition!', 'Explore the powerful connection between what we eat and how we feel. Share your experiences, learn about nutrition''s impact on mental health, and support each other in making positive changes.');