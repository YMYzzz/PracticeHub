import Dexie, { Table } from 'dexie';
import { createId } from '../utils/id';
import type { DBSchema, Exercise, Plan, Session, UserPreferences } from './types';

export class PracticeHubDB extends Dexie {
  exercises!: Table<Exercise, string>;
  plans!: Table<Plan, string>;
  sessions!: Table<Session, string>;
  templates!: Table<Plan, string>;
  preferences!: Table<UserPreferences, string>;

  constructor(name = 'practicehub') {
    super(name);

    this.version(1).stores({
      exercises: 'id, name',
      plans: 'id, name',
      sessions: 'id, planId, startedAt, endedAt',
      templates: 'id, name',
      preferences: 'id'
    }).populate(async () => {
      const now = Date.now();
      const seedExercises: Exercise[] = [
        {
          id: createId(),
          name: 'Push-up',
          description: 'Bodyweight push exercise',
          muscleGroups: ['chest', 'triceps', 'shoulders'],
          equipment: [],
          createdAt: now,
          updatedAt: now
        },
        {
          id: createId(),
          name: 'Squat',
          description: 'Bodyweight squat',
          muscleGroups: ['quadriceps', 'glutes'],
          equipment: [],
          createdAt: now,
          updatedAt: now
        }
      ];

      const defaultPrefs: UserPreferences = {
        id: 'default',
        units: 'metric',
        darkMode: false,
        restTimerSeconds: 90,
        createdAt: now,
        updatedAt: now
      };

      await this.exercises.bulkAdd(seedExercises as any);
      await this.preferences.add(defaultPrefs as any);
    });

    this.version(2).stores({
      exercises: 'id, name, archived',
      plans: 'id, name',
      sessions: 'id, planId, startedAt, endedAt',
      templates: 'id, name',
      preferences: 'id'
    }).upgrade(async tx => {
      await tx.table('exercises').toCollection().modify((e: any) => {
        if (typeof e.archived !== 'boolean') e.archived = false;
      });
    });

    this.exercises = this.table('exercises');
    this.plans = this.table('plans');
    this.sessions = this.table('sessions');
    this.templates = this.table('templates');
    this.preferences = this.table('preferences');
  }
}

export const db = new PracticeHubDB();

export function createDB(name?: string) {
  return new PracticeHubDB(name);
}
