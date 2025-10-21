import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import type { Exercise, Plan, Session, UserPreferences } from '../db/types';

export function useExercises(): Exercise[] | undefined {
  return useLiveQuery(() => db.exercises.toArray(), []);
}

export function useActiveExercises(): Exercise[] | undefined {
  return useLiveQuery(async () => {
    const all = await db.exercises.toArray();
    return all.filter(e => !e.archived);
  }, []);
}

export function useExercise(id?: string): Exercise | undefined {
  return useLiveQuery(() => (id ? db.exercises.get(id) : undefined), [id]) as any;
}

export function usePlans(): Plan[] | undefined {
  return useLiveQuery(() => db.plans.toArray(), []);
}

export function useSessions(): Session[] | undefined {
  return useLiveQuery(() => db.sessions.toArray(), []);
}

export function usePreferences(): UserPreferences | undefined {
  return useLiveQuery(() => db.preferences.get('default'), []);
}
