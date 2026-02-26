/**
 * Exercise Database with Duration Estimates
 * Pre-defined exercises with timing for accurate schedule generation
 */

import type { Exercise } from './types';

export interface TimedExercise extends Exercise {
  durationMinutes: number; // Total time including sets, reps, and rest
  isWarmup?: boolean;
  isCooldown?: boolean;
}

/**
 * Core exercise library
 * All exercises include realistic duration estimates
 */
export const EXERCISE_DATABASE: TimedExercise[] = [
  // === WARMUP EXERCISES (5 minutes) ===
  {
    id: 'warmup-dynamic-stretch',
    name: 'Dynamic Stretching Routine',
    category: 'warmup',
    equipment: ['none'],
    difficulty: 'beginner',
    muscleGroups: ['full_body'],
    durationMinutes: 5,
    isWarmup: true,
    description: 'Arm circles, leg swings, torso twists, hip circles',
  },
  {
    id: 'warmup-jumping-jacks',
    name: 'Jumping Jacks',
    category: 'warmup',
    equipment: ['none'],
    difficulty: 'beginner',
    muscleGroups: ['full_body'],
    durationMinutes: 3,
    isWarmup: true,
    sets: 3,
    reps: '30 seconds',
    restSeconds: 15,
  },

  // === BODYWEIGHT STRENGTH (3-5 minutes each) ===
  {
    id: 'push-ups',
    name: 'Push-Ups',
    category: 'strength',
    equipment: ['none'],
    difficulty: 'beginner',
    muscleGroups: ['chest', 'triceps', 'shoulders'],
    durationMinutes: 4,
    sets: 3,
    reps: '10-15',
    restSeconds: 60,
    description: 'Standard push-up position, full range of motion',
  },
  {
    id: 'bodyweight-squats',
    name: 'Bodyweight Squats',
    category: 'strength',
    equipment: ['none'],
    difficulty: 'beginner',
    muscleGroups: ['quads', 'glutes', 'hamstrings'],
    durationMinutes: 4,
    sets: 3,
    reps: '15-20',
    restSeconds: 60,
    description: 'Feet shoulder-width, squat to parallel or below',
  },
  {
    id: 'plank',
    name: 'Plank Hold',
    category: 'strength',
    equipment: ['none'],
    difficulty: 'beginner',
    muscleGroups: ['core', 'shoulders'],
    durationMinutes: 3,
    sets: 3,
    reps: '30-45 seconds',
    restSeconds: 30,
    description: 'Forearm plank, maintain straight body line',
  },
  {
    id: 'lunges',
    name: 'Walking Lunges',
    category: 'strength',
    equipment: ['none'],
    difficulty: 'beginner',
    muscleGroups: ['quads', 'glutes', 'hamstrings'],
    durationMinutes: 4,
    sets: 3,
    reps: '10 per leg',
    restSeconds: 60,
    description: 'Alternate legs, knee to 90 degrees',
  },
  {
    id: 'mountain-climbers',
    name: 'Mountain Climbers',
    category: 'cardio',
    equipment: ['none'],
    difficulty: 'intermediate',
    muscleGroups: ['core', 'shoulders', 'legs'],
    durationMinutes: 3,
    sets: 3,
    reps: '30 seconds',
    restSeconds: 30,
    description: 'High plank, drive knees to chest alternating',
  },

  // === DUMBBELL EXERCISES (4-6 minutes each) ===
  {
    id: 'dumbbell-press',
    name: 'Dumbbell Chest Press',
    category: 'strength',
    equipment: ['dumbbells', 'bench'],
    difficulty: 'intermediate',
    muscleGroups: ['chest', 'triceps', 'shoulders'],
    durationMinutes: 5,
    sets: 3,
    reps: '8-12',
    restSeconds: 90,
    description: 'Lie on bench, press dumbbells from chest',
  },
  {
    id: 'dumbbell-rows',
    name: 'Dumbbell Rows',
    category: 'strength',
    equipment: ['dumbbells', 'bench'],
    difficulty: 'intermediate',
    muscleGroups: ['back', 'biceps'],
    durationMinutes: 5,
    sets: 3,
    reps: '8-12 per arm',
    restSeconds: 90,
    description: 'Single-arm row, pull to hip',
  },
  {
    id: 'dumbbell-squats',
    name: 'Goblet Squats',
    category: 'strength',
    equipment: ['dumbbells'],
    difficulty: 'intermediate',
    muscleGroups: ['quads', 'glutes'],
    durationMinutes: 5,
    sets: 3,
    reps: '10-15',
    restSeconds: 90,
    description: 'Hold dumbbell at chest, squat deep',
  },
  {
    id: 'dumbbell-shoulder-press',
    name: 'Dumbbell Shoulder Press',
    category: 'strength',
    equipment: ['dumbbells'],
    difficulty: 'intermediate',
    muscleGroups: ['shoulders', 'triceps'],
    durationMinutes: 5,
    sets: 3,
    reps: '8-12',
    restSeconds: 90,
    description: 'Press dumbbells overhead from shoulders',
  },
  {
    id: 'dumbbell-curls',
    name: 'Dumbbell Bicep Curls',
    category: 'strength',
    equipment: ['dumbbells'],
    difficulty: 'beginner',
    muscleGroups: ['biceps'],
    durationMinutes: 4,
    sets: 3,
    reps: '10-15',
    restSeconds: 60,
    description: 'Curl dumbbells from extended to contracted',
  },

  // === RESISTANCE BAND EXERCISES (3-5 minutes each) ===
  {
    id: 'band-chest-press',
    name: 'Resistance Band Chest Press',
    category: 'strength',
    equipment: ['resistance_bands'],
    difficulty: 'beginner',
    muscleGroups: ['chest', 'triceps'],
    durationMinutes: 4,
    sets: 3,
    reps: '12-15',
    restSeconds: 60,
    description: 'Band behind back, press forward',
  },
  {
    id: 'band-rows',
    name: 'Resistance Band Rows',
    category: 'strength',
    equipment: ['resistance_bands'],
    difficulty: 'beginner',
    muscleGroups: ['back', 'biceps'],
    durationMinutes: 4,
    sets: 3,
    reps: '12-15',
    restSeconds: 60,
    description: 'Anchor band, pull to torso',
  },
  {
    id: 'band-squats',
    name: 'Resistance Band Squats',
    category: 'strength',
    equipment: ['resistance_bands'],
    difficulty: 'beginner',
    muscleGroups: ['quads', 'glutes'],
    durationMinutes: 4,
    sets: 3,
    reps: '15-20',
    restSeconds: 60,
    description: 'Stand on band, hold handles, squat',
  },

  // === CARDIO EXERCISES (3-10 minutes) ===
  {
    id: 'burpees',
    name: 'Burpees',
    category: 'cardio',
    equipment: ['none'],
    difficulty: 'advanced',
    muscleGroups: ['full_body'],
    durationMinutes: 3,
    sets: 3,
    reps: '10',
    restSeconds: 60,
    description: 'Squat, plank, push-up, jump',
  },
  {
    id: 'high-knees',
    name: 'High Knees',
    category: 'cardio',
    equipment: ['none'],
    difficulty: 'beginner',
    muscleGroups: ['legs', 'core'],
    durationMinutes: 3,
    sets: 3,
    reps: '30 seconds',
    restSeconds: 30,
    description: 'Run in place, drive knees high',
  },
  {
    id: 'jump-rope',
    name: 'Jump Rope',
    category: 'cardio',
    equipment: ['none'],
    difficulty: 'intermediate',
    muscleGroups: ['legs', 'shoulders'],
    durationMinutes: 5,
    sets: 3,
    reps: '1 minute',
    restSeconds: 30,
    description: 'Continuous jumping, maintain rhythm',
  },

  // === COOLDOWN EXERCISES (5 minutes) ===
  {
    id: 'cooldown-static-stretch',
    name: 'Static Stretching Routine',
    category: 'cooldown',
    equipment: ['none'],
    difficulty: 'beginner',
    muscleGroups: ['full_body'],
    durationMinutes: 5,
    isCooldown: true,
    description: 'Hold each stretch 30 seconds: hamstrings, quads, chest, shoulders',
  },
  {
    id: 'cooldown-yoga-flow',
    name: 'Cool Down Yoga Flow',
    category: 'flexibility',
    equipment: ['none'],
    difficulty: 'beginner',
    muscleGroups: ['full_body'],
    durationMinutes: 5,
    isCooldown: true,
    description: 'Child pose, downward dog, cobra stretch',
  },

  // === CORE EXERCISES (3-4 minutes) ===
  {
    id: 'crunches',
    name: 'Crunches',
    category: 'strength',
    equipment: ['none'],
    difficulty: 'beginner',
    muscleGroups: ['core'],
    durationMinutes: 3,
    sets: 3,
    reps: '15-20',
    restSeconds: 45,
    description: 'Lie on back, crunch up',
  },
  {
    id: 'bicycle-crunches',
    name: 'Bicycle Crunches',
    category: 'strength',
    equipment: ['none'],
    difficulty: 'intermediate',
    muscleGroups: ['core', 'obliques'],
    durationMinutes: 3,
    sets: 3,
    reps: '20 total',
    restSeconds: 45,
    description: 'Alternating elbow to opposite knee',
  },
  {
    id: 'russian-twists',
    name: 'Russian Twists',
    category: 'strength',
    equipment: ['none'],
    difficulty: 'intermediate',
    muscleGroups: ['obliques', 'core'],
    durationMinutes: 3,
    sets: 3,
    reps: '20 twists',
    restSeconds: 45,
    description: 'Sit with feet elevated, twist torso side to side',
  },
];

/**
 * Filter exercises by equipment availability
 */
export function filterByEquipment(equipment: string[]): TimedExercise[] {
  if (equipment.includes('full_gym') || equipment.includes('home_gym')) {
    return EXERCISE_DATABASE;
  }
  
  return EXERCISE_DATABASE.filter(exercise => 
    exercise.equipment.some(eq => 
      eq === 'none' || equipment.includes(eq)
    )
  );
}

/**
 * Filter exercises by difficulty
 */
export function filterByDifficulty(
  exercises: TimedExercise[],
  maxDifficulty: 'beginner' | 'intermediate' | 'advanced' | 'elite'
): TimedExercise[] {
  const difficultyOrder = ['beginner', 'intermediate', 'advanced', 'elite'];
  const maxIndex = difficultyOrder.indexOf(maxDifficulty);
  
  return exercises.filter(ex => 
    difficultyOrder.indexOf(ex.difficulty) <= maxIndex
  );
}

/**
 * Get warmup exercises
 */
export function getWarmups(): TimedExercise[] {
  return EXERCISE_DATABASE.filter(ex => ex.isWarmup);
}

/**
 * Get cooldown exercises
 */
export function getCooldowns(): TimedExercise[] {
  return EXERCISE_DATABASE.filter(ex => ex.isCooldown);
}

/**
 * Get main workout exercises (not warmup/cooldown)
 */
export function getMainExercises(
  equipment: string[],
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'elite'
): TimedExercise[] {
  let exercises = filterByEquipment(equipment);
  exercises = filterByDifficulty(exercises, difficulty);
  return exercises.filter(ex => !ex.isWarmup && !ex.isCooldown);
}
