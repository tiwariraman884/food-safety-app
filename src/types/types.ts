// Placeholder types file - not used in current implementation
export interface User {
  id: string;
  email: string;
  app_metadata?: any;
  user_metadata?: any;
  aud?: string;
  created_at?: string;
}

export interface Profile {
  id: string;
  email: string;
  name?: string;
}
