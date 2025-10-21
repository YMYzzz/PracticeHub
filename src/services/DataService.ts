import { db, PracticeHubDB } from '../db';
import { ExerciseRepository } from '../repositories/ExerciseRepository';
import { PlanRepository } from '../repositories/PlanRepository';
import { SessionRepository } from '../repositories/SessionRepository';
import { TemplateRepository } from '../repositories/TemplateRepository';
import { PreferencesRepository } from '../repositories/PreferencesRepository';

export class DataService {
  exercises: ExerciseRepository;
  plans: PlanRepository;
  sessions: SessionRepository;
  templates: TemplateRepository;
  preferences: PreferencesRepository;

  constructor(database: PracticeHubDB = db) {
    this.exercises = new ExerciseRepository(database.exercises);
    this.plans = new PlanRepository(database.plans);
    this.sessions = new SessionRepository(database.sessions);
    this.templates = new TemplateRepository(database.templates);
    this.preferences = new PreferencesRepository(database.preferences);
  }
}

export const dataService = new DataService();
