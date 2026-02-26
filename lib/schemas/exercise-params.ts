import { z } from 'zod';

/**
 * Exercise Planner Parameter Schema
 * Defines all input parameters for generating personalized exercise schedules
 */

// Enums for controlled values
export const IntensityLevel = z.enum(['beginner', 'intermediate', 'advanced', 'elite']);
export const DurationUnit = z.enum(['minutes', 'hours']);
export const Equipment = z.enum([
  'none',
  'dumbbells',
  'barbell',
  'kettlebell',
  'resistance_bands',
  'pull_up_bar',
  'bench',
  'full_gym',
  'home_gym',
]);
export const FitnessGoal = z.enum([
  'weight_loss',
  'muscle_gain',
  'strength',
  'endurance',
  'flexibility',
  'general_fitness',
  'athletic_performance',
  'rehabilitation',
]);
export const WorkoutFrequency = z.enum([
  'daily',
  'three_times_week',
  'four_times_week',
  'five_times_week',
  'six_times_week',
]);

// Main parameter schema
export const ExercisePlannerParamsSchema = z.object({
  // User profile
  intensity: IntensityLevel.default('beginner'),
  
  // Time commitment
  duration: z.number().min(10).max(180).describe('Workout duration in specified unit'),
  durationUnit: DurationUnit.default('minutes'),
  frequency: WorkoutFrequency.default('three_times_week'),
  
  // Equipment availability
  equipment: z.array(Equipment).min(1).describe('Available equipment (can select multiple)'),
  
  // Goals (can have multiple)
  goals: z.array(FitnessGoal).min(1).max(3).describe('Primary fitness goals (1-3)'),
  
  // Optional constraints
  preferences: z.object({
    avoidExercises: z.array(z.string()).optional().describe('Exercises to avoid (e.g., "squats", "burpees")'),
    focusAreas: z.array(z.string()).optional().describe('Body areas to focus on (e.g., "arms", "core", "legs")'),
    includeWarmup: z.boolean().default(true),
    includeCooldown: z.boolean().default(true),
    restDayPreference: z.array(z.string()).optional().describe('Preferred rest days (e.g., ["saturday", "sunday"])'),
  }).optional(),
  
  // User constraints (optional but recommended)
  constraints: z.object({
    injuries: z.array(z.string()).optional().describe('Current injuries or limitations'),
    experienceYears: z.number().min(0).max(50).optional().describe('Years of training experience'),
    age: z.number().min(13).max(100).optional(),
  }).optional(),
});

// Export types
export type ExercisePlannerParams = z.infer<typeof ExercisePlannerParamsSchema>;
export type IntensityLevel = z.infer<typeof IntensityLevel>;
export type Equipment = z.infer<typeof Equipment>;
export type FitnessGoal = z.infer<typeof FitnessGoal>;

// Validation helper
export function validateExerciseParams(params: unknown) {
  return ExercisePlannerParamsSchema.safeParse(params);
}

// Example valid input
export const exampleParams: ExercisePlannerParams = {
  intensity: 'intermediate',
  duration: 45,
  durationUnit: 'minutes',
  frequency: 'four_times_week',
  equipment: ['dumbbells', 'resistance_bands'],
  goals: ['muscle_gain', 'strength'],
  preferences: {
    focusAreas: ['chest', 'arms', 'back'],
    includeWarmup: true,
    includeCooldown: true,
    restDayPreference: ['saturday', 'sunday'],
  },
  constraints: {
    experienceYears: 3,
    age: 28,
  },
};
