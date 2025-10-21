export type ID = string;

export interface Exercise {
  id: ID;
  name: string;
  description?: string;
  muscleGroups?: string[];
  equipment?: string[];
  createdAt: number;
  updatedAt: number;
  // Added in v2
  archived?: boolean;
}

export interface PlanItem {
  exerciseId: ID;
  sets: number;
  reps?: string; // e.g. "8-12" or "AMRAP"
  restSeconds?: number;
}

export interface Plan {
  id: ID;
  name: string;
  description?: string;
  items: PlanItem[];
  createdAt: number;
  updatedAt: number;
}

export interface SessionEntrySet {
  reps: number;
  weight?: number; // in kg or lb depending on preferences
  rpe?: number;
}

export interface SessionEntry {
  exerciseId: ID;
  sets: SessionEntrySet[];
  notes?: string;
}

export interface Session {
  id: ID;
  planId?: ID;
  startedAt: number;
  endedAt?: number;
  entries: SessionEntry[];
  notes?: string;
}

export type UnitsSystem = 'metric' | 'imperial';

export interface UserPreferences {
  id: ID; // singleton id: 'default'
  units: UnitsSystem;
  darkMode: boolean;
  restTimerSeconds: number;
  createdAt: number;
  updatedAt: number;
}

export interface DBSchema {
  exercises: Exercise;
  plans: Plan;
  sessions: Session;
  templates: Plan; // reuse Plan shape for templates
  preferences: UserPreferences;
}
