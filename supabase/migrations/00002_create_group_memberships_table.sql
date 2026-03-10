-- Create group_memberships table
CREATE TABLE public.group_memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  group_name TEXT NOT NULL,
  joined_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, group_name)
);

-- Enable RLS
ALTER TABLE public.group_memberships ENABLE ROW LEVEL SECURITY;

-- Policies for group_memberships
CREATE POLICY "Users can view their own memberships" ON group_memberships
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can join groups" ON group_memberships
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave groups" ON group_memberships
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Create index for faster queries
CREATE INDEX idx_group_memberships_user_id ON group_memberships(user_id);
CREATE INDEX idx_group_memberships_group_name ON group_memberships(group_name);