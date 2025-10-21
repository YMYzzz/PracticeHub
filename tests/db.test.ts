import 'fake-indexeddb/auto';
import Dexie from 'dexie';
import { describe, it, expect, beforeEach } from 'vitest';
import { createDB, PracticeHubDB } from '../src/db';
import { DataService } from '../src/services/DataService';

const uniqueDbName = () => 'ph-test-' + Math.random().toString(36).slice(2);

describe('PracticeHubDB basic behavior', () => {
  it('seeds initial data on first open', async () => {
    const name = uniqueDbName();
    const db = createDB(name);
    await db.open();
    const ex = await db.exercises.toArray();
    expect(ex.length).toBeGreaterThanOrEqual(2);
    const prefs = await db.preferences.get('default');
    expect(prefs).toBeTruthy();
  });

  it('repository CRUD works and persists across reloads', async () => {
    const name = uniqueDbName();
    const db1 = createDB(name);
    await db1.open();

    const service = new DataService(db1);

    const now = Date.now();
    const id = await service.exercises.add({
      name: 'Deadlift',
      description: 'Barbell deadlift',
      muscleGroups: ['back', 'hamstrings', 'glutes'],
      equipment: ['barbell'],
      createdAt: now,
      updatedAt: now
    });

    let fetched = await service.exercises.getById(id);
    expect(fetched?.name).toBe('Deadlift');

    db1.close();

    const db2 = createDB(name);
    await db2.open();

    const stillThere = await db2.exercises.get(id);
    expect(stillThere?.name).toBe('Deadlift');
  });

  it('applies migration to add archived flag with default false', async () => {
    const name = uniqueDbName();

    class V1DB extends Dexie {
      exercises!: Dexie.Table<any, string>;
      constructor() {
        super(name);
        this.version(1).stores({
          exercises: 'id, name',
          plans: 'id, name',
          sessions: 'id, planId, startedAt, endedAt',
          templates: 'id, name',
          preferences: 'id'
        }).populate(async () => {
          await (this.table('exercises') as any).add({
            id: 'ex-legacy',
            name: 'Legacy Exercise',
            createdAt: Date.now(),
            updatedAt: Date.now()
          });
        });
        this.exercises = this.table('exercises');
      }
    }

    const legacy = new V1DB();
    await legacy.open();
    legacy.close();

    const upgraded = new PracticeHubDB(name);
    await upgraded.open();
    const ex = await upgraded.exercises.get('ex-legacy');
    expect(ex).toBeTruthy();
    expect(ex?.archived).toBe(false);
  });
});
