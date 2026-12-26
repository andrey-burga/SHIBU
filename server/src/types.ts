export type UserPlan = 'free' | 'pro';
export type UserRole = 'user' | 'admin';
export type ProjectFormat = '4:5' | '9:16';

export interface PublicUser {
  id: string;
  email: string;
  name: string;
  plan: UserPlan;
  role: UserRole;
  created_at: string;
}

export interface UserRow extends PublicUser {
  password_hash: string;
}

export interface ProjectRow {
  id: string;
  user_id: string;
  title: string;
  format: ProjectFormat;
  data: Record<string, unknown>;
  thumbnail_url: string | null;
  updated_at: string;
  created_at: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: PublicUser;
    }
  }
}
