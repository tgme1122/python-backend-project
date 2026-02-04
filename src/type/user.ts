export type UserOut = {
  id: string;           // UUID string
  name: string;
  email: string;
  roles: string[];
  created_at?: string | null;
};
