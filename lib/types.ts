/**
 * Core TypeScript types for Exercise Planner
 */

export interface Exercise {
  id: string;
  name: string;
  category: 'strength' | 'cardio' | 'flexibility' | 'warmup' | 'cooldown';
  equipment: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  muscleGroups: string[];
  description?: string;
  sets?: number;
  reps?: number | string; // e.g., "8-12" or "30 seconds"
  restSeconds?: number;
  videoUrl?: string;
  notes?: string;
}

export interface WorkoutDay {
  dayNumber: number;
  dayName?: string; // e.g., "Monday", "Leg Day"
  isRestDay: boolean;
  focus?: string;
  totalDurationMinutes?: number;
  exercises: Exercise[];
}

export interface ExerciseSchedule {
  weekNumber: number;
  startDate?: Date;
  endDate?: Date;
  days: WorkoutDay[];
  summary: {
    totalWorkouts: number;
    totalRestDays: number;
    averageDurationMinutes: number;
    primaryGoals: string[];
  };
}

export interface GeneratedPlan {
  id: string;
  createdAt: Date;
  parameters: Record<string, unknown>;
  schedule: ExerciseSchedule[];
  recommendations: string[];
  progressTracking?: {
    suggestedMetrics: string[];
    progressionStrategy: string;
  };
}
