import { supabase } from './supabase';

export interface GroupMembership {
  id: string;
  user_id: string;
  group_name: string;
  joined_at: string;
}

export interface GroupPost {
  id: string;
  group_name: string;
  user_id: string;
  username: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

// Get all groups the user has joined
export async function getUserGroupMemberships(userId: string): Promise<GroupMembership[]> {
  const { data, error } = await supabase
    .from('group_memberships')
    .select('*')
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching group memberships:', error);
    return [];
  }

  return data || [];
}

// Check if user is member of a specific group
export async function isGroupMember(userId: string, groupName: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('group_memberships')
    .select('id')
    .eq('user_id', userId)
    .eq('group_name', groupName)
    .maybeSingle();

  if (error) {
    console.error('Error checking group membership:', error);
    return false;
  }

  return !!data;
}

// Join a group
export async function joinGroup(userId: string, groupName: string): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase
    .from('group_memberships')
    .insert({
      user_id: userId,
      group_name: groupName,
    });

  if (error) {
    console.error('Error joining group:', error);
    return { success: false, error: error.message };
  }

  return { success: true };
}

// Leave a group
export async function leaveGroup(userId: string, groupName: string): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase
    .from('group_memberships')
    .delete()
    .eq('user_id', userId)
    .eq('group_name', groupName);

  if (error) {
    console.error('Error leaving group:', error);
    return { success: false, error: error.message };
  }

  return { success: true };
}

// Get posts for a specific group
export async function getGroupPosts(groupName: string): Promise<GroupPost[]> {
  const { data, error } = await supabase
    .from('group_posts')
    .select('*')
    .eq('group_name', groupName)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching group posts:', error);
    return [];
  }

  return data || [];
}

// Create a new post in a group
export async function createGroupPost(
  groupName: string,
  userId: string,
  username: string,
  title: string,
  content: string
): Promise<{ success: boolean; error?: string; post?: GroupPost }> {
  const { data, error } = await supabase
    .from('group_posts')
    .insert({
      group_name: groupName,
      user_id: userId,
      username: username,
      title: title,
      content: content,
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating post:', error);
    return { success: false, error: error.message };
  }

  return { success: true, post: data };
}

// Get member count for a group
export async function getGroupMemberCount(groupName: string): Promise<number> {
  const { count, error } = await supabase
    .from('group_memberships')
    .select('*', { count: 'exact', head: true })
    .eq('group_name', groupName);

  if (error) {
    console.error('Error fetching member count:', error);
    return 0;
  }

  return count || 0;
}
