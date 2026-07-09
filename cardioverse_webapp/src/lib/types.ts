export type UserRole = "mahasiswa" | "instruktur";
export type ModuleKey = "wavemap" | "waveread" | "wavepulse" | "waveform";

export type DemoAccount = {
  email: string;
  password: string;
  role: UserRole;
  name: string;
};

export type ModuleProgress = {
  completed: number;
  score: number;
  weakTopics: string[];
};

export type RecentActivity = {
  id: string;
  label: string;
  moduleKey: ModuleKey;
  score: number;
};

export type DemoState = {
  activeRole: UserRole;
  currentUser: Omit<DemoAccount, "password"> | null;
  lastVisitedPath: string;
  viewedOnboarding: string[];
  moduleProgress: Record<ModuleKey, ModuleProgress>;
  recentActivity: RecentActivity[];
};

export type RoleCard = {
  role: UserRole;
  title: string;
  description: string;
};
