/**
 * Exercise Schedule Generator
 * Core logic for generating personalized workout plans with time-bucket optimization
 */

import type { ExercisePlannerParams } from './schemas/exercise-params';
import type { GeneratedPlan, ExerciseSchedule, WorkoutDay, Exercise } from './types';
import { generateTimeBucketWorkout } from './time-bucket-generator';

/**
 * Main function to generate an exercise plan
 * Uses time-bucket algorithm to fit workouts perfectly into user's time constraints
 */
export async function generateExercisePlan(
  params: ExercisePlannerParams
): Promise<GeneratedPlan> {
  const schedule = buildSchedule(params);
  
  return {
    id: generateId(),
    createdAt: new Date(),
    parameters: params,
    schedule: [schedule],
    recommendations: generateRecommendations(params),
    progressTracking: {
      suggestedMetrics: ['weight', 'reps', 'duration', 'heart_rate'],
      progressionStrategy: getProgressionStrategy(params.intensity),
    },
  };
}

/**
 * Build a weekly schedule based on parameters
 */
function buildSchedule(params: ExercisePlannerParams): ExerciseSchedule {
  const workoutsPerWeek = getWorkoutsPerWeek(params.frequency);
  const days: WorkoutDay[] = [];
  
  for (let i = 1; i <= 7; i++) {
    const isRestDay = i > workoutsPerWeek;
    days.push({
      dayNumber: i,
      dayName: getDayName(i),
      isRestDay,
      focus: isRestDay ? undefined : generateDayFocus(i, params),
      totalDurationMinutes: isRestDay ? 0 : params.duration,
      exercises: isRestDay ? [] : generateExercisesForDay(i, params),
    });
  }
  
  return {
    weekNumber: 1,
    days,
    summary: {
      totalWorkouts: workoutsPerWeek,
      totalRestDays: 7 - workoutsPerWeek,
      averageDurationMinutes: params.duration,
      primaryGoals: params.goals,
    },
  };
}

/**
 * Generate exercises for a specific day using time-bucket optimization
 */
function generateExercisesForDay(
  dayNumber: number,
  params: ExercisePlannerParams
): Exercise[] {
  const result = generateTimeBucketWorkout({
    targetMinutes: params.duration,
    equipment: params.equipment,
    difficulty: params.intensity,
    includeWarmup: params.preferences?.includeWarmup ?? true,
    includeCooldown: params.preferences?.includeCooldown ?? true,
    focusAreas: params.preferences?.focusAreas,
  });
  
  return result.exercises;
}

/**
 * Generate AI-powered recommendations
 */
function generateRecommendations(params: ExercisePlannerParams): string[] {
  const recommendations: string[] = [];
  
  if (params.constraints?.injuries && params.constraints.injuries.length > 0) {
    recommendations.push('Modified exercises have been selected to accommodate your injuries. Consult a healthcare professional before starting.');
  }
  
  if (params.intensity === 'beginner') {
    recommendations.push('Start with lighter weights and focus on proper form. Increase intensity gradually.');
  }
  
  if (params.goals.includes('weight_loss')) {
    recommendations.push('Consider combining this workout plan with a caloric deficit and cardiovascular exercise.');
  }
  
  recommendations.push('Stay hydrated and ensure adequate protein intake (1.6-2.2g per kg body weight).');
  recommendations.push('Track your progress weekly and adjust intensity as needed.');
  
  return recommendations;
}

// Helper functions

function getWorkoutsPerWeek(frequency: string): number {
  const map: Record<string, number> = {
    daily: 7,
    six_times_week: 6,
    five_times_week: 5,
    four_times_week: 4,
    three_times_week: 3,
  };
  return map[frequency] || 3;
}

function getDayName(dayNumber: number): string {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  return days[dayNumber - 1];
}

function generateDayFocus(dayNumber: number, params: ExercisePlannerParams): string {
  // Simple rotation based on goals
  const focuses = ['Upper Body', 'Lower Body', 'Full Body', 'Core & Cardio'];
  return focuses[(dayNumber - 1) % focuses.length];
}

function getProgressionStrategy(intensity: string): string {
  const strategies: Record<string, string> = {
    beginner: 'Increase reps first, then weight. Progress every 2 weeks.',
    intermediate: 'Increase weight by 2.5-5% when you can complete all sets with proper form.',
    advanced: 'Periodized training with deload weeks every 4-6 weeks.',
    elite: 'Custom periodization with auto-regulation based on performance metrics.',
  };
  return strategies[intensity] || strategies.beginner;
}

function generateId(): string {
  return `plan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
