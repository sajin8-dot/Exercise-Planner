/**
 * Time Bucket Exercise Generator
 * Smart algorithm to fit exercises perfectly into time buckets (20 min, 30 min, etc.)
 */

import type { TimedExercise } from './exercise-database';
import type { Exercise } from './types';
import {
  getWarmups,
  getCooldowns,
  getMainExercises,
} from './exercise-database';

export interface TimeBucketOptions {
  targetMinutes: number; // 20 or 30 (or any custom duration)
  equipment: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'elite';
  includeWarmup: boolean;
  includeCooldown: boolean;
  focusAreas?: string[]; // e.g., ['chest', 'arms']
}

export interface TimeBucketResult {
  exercises: Exercise[];
  totalDuration: number;
  breakdown: {
    warmup: number;
    main: number;
    cooldown: number;
  };
  unused: number; // Minutes left over (should be 0 or minimal)
}

/**
 * Main function: Generate workout that fits exactly into time bucket
 */
export function generateTimeBucketWorkout(
  options: TimeBucketOptions
): TimeBucketResult {
  const {
    targetMinutes,
    equipment,
    difficulty,
    includeWarmup,
    includeCooldown,
    focusAreas,
  } = options;

  let remainingMinutes = targetMinutes;
  const selectedExercises: Exercise[] = [];
  const breakdown = { warmup: 0, main: 0, cooldown: 0 };

  // Step 1: Add warmup (if requested)
  if (includeWarmup && remainingMinutes >= 3) {
    const warmups = getWarmups();
    const selectedWarmup = selectBestFit(warmups, Math.min(5, remainingMinutes));
    
    if (selectedWarmup) {
      selectedExercises.push(selectedWarmup);
      remainingMinutes -= selectedWarmup.durationMinutes;
      breakdown.warmup = selectedWarmup.durationMinutes;
    }
  }

  // Step 2: Reserve cooldown time (if requested)
  let cooldownTime = 0;
  if (includeCooldown && remainingMinutes >= 5) {
    cooldownTime = 5;
    remainingMinutes -= cooldownTime;
  }

  // Step 3: Fill main workout with optimal exercise selection
  const mainExercises = getMainExercises(equipment, difficulty);
  const selectedMain = fillTimeBucket(
    mainExercises,
    remainingMinutes,
    focusAreas
  );

  selectedExercises.push(...selectedMain);
  breakdown.main = selectedMain.reduce((sum, ex) => sum + ex.durationMinutes, 0);

  // Step 4: Add cooldown
  if (cooldownTime > 0) {
    const cooldowns = getCooldowns();
    const selectedCooldown = selectBestFit(cooldowns, cooldownTime);
    
    if (selectedCooldown) {
      selectedExercises.push(selectedCooldown);
      breakdown.cooldown = selectedCooldown.durationMinutes;
    }
  }

  const totalDuration = breakdown.warmup + breakdown.main + breakdown.cooldown;
  const unused = targetMinutes - totalDuration;

  return {
    exercises: selectedExercises,
    totalDuration,
    breakdown,
    unused: Math.max(0, unused),
  };
}

/**
 * Knapsack-style algorithm to fill time bucket optimally
 * Prioritizes exercises based on focus areas and variety
 */
function fillTimeBucket(
  availableExercises: TimedExercise[],
  targetMinutes: number,
  focusAreas?: string[]
): TimedExercise[] {
  const selected: TimedExercise[] = [];
  const usedCategories = new Set<string>();
  const usedMuscleGroups = new Set<string>();
  let remainingTime = targetMinutes;

  // Sort exercises by priority
  const prioritized = prioritizeExercises(availableExercises, focusAreas);

  // Greedy selection with variety constraints
  for (const exercise of prioritized) {
    // Skip if we don't have enough time
    if (exercise.durationMinutes > remainingTime) {
      continue;
    }

    // Encourage variety: prefer different categories and muscle groups
    const categoryOverlap = usedCategories.has(exercise.category);
    const muscleOverlap = exercise.muscleGroups.some(mg => usedMuscleGroups.has(mg));

    // Allow some overlap but prefer variety
    if (selected.length >= 3 && categoryOverlap && muscleOverlap) {
      continue;
    }

    // Add exercise
    selected.push(exercise);
    remainingTime -= exercise.durationMinutes;
    usedCategories.add(exercise.category);
    exercise.muscleGroups.forEach(mg => usedMuscleGroups.add(mg));

    // Stop if we're within 1 minute of target (good enough)
    if (remainingTime <= 1) {
      break;
    }
  }

  // If we have significant time left, try to add one more smaller exercise
  if (remainingTime >= 3) {
    const filler = prioritized.find(
      ex => ex.durationMinutes <= remainingTime && !selected.includes(ex)
    );
    if (filler) {
      selected.push(filler);
    }
  }

  return selected;
}

/**
 * Prioritize exercises based on focus areas and variety
 */
function prioritizeExercises(
  exercises: TimedExercise[],
  focusAreas?: string[]
): TimedExercise[] {
  return [...exercises].sort((a, b) => {
    // If focus areas specified, prioritize matching exercises
    if (focusAreas && focusAreas.length > 0) {
      const aMatches = a.muscleGroups.some(mg =>
        focusAreas.some(fa => mg.toLowerCase().includes(fa.toLowerCase()))
      );
      const bMatches = b.muscleGroups.some(mg =>
        focusAreas.some(fa => mg.toLowerCase().includes(fa.toLowerCase()))
      );

      if (aMatches && !bMatches) return -1;
      if (!aMatches && bMatches) return 1;
    }

    // Prioritize compound movements (multiple muscle groups)
    const aCompound = a.muscleGroups.length;
    const bCompound = b.muscleGroups.length;
    if (aCompound !== bCompound) {
      return bCompound - aCompound;
    }

    // Prefer strength over cardio for main workout
    const categoryPriority = { strength: 0, cardio: 1, flexibility: 2, warmup: 3, cooldown: 4 };
    return categoryPriority[a.category] - categoryPriority[b.category];
  });
}

/**
 * Select single best-fit exercise for a time slot
 */
function selectBestFit(
  exercises: TimedExercise[],
  targetMinutes: number
): TimedExercise | null {
  // Find exercise closest to target duration without exceeding
  let best: TimedExercise | null = null;
  let bestDiff = Infinity;

  for (const exercise of exercises) {
    if (exercise.durationMinutes <= targetMinutes) {
      const diff = targetMinutes - exercise.durationMinutes;
      if (diff < bestDiff) {
        best = exercise;
        bestDiff = diff;
      }
    }
  }

  return best;
}

/**
 * Preset configurations for common time buckets
 */
export const TIME_BUCKET_PRESETS = {
  quick20: {
    targetMinutes: 20,
    includeWarmup: true,
    includeCooldown: true,
    description: '20-minute express workout',
  },
  standard30: {
    targetMinutes: 30,
    includeWarmup: true,
    includeCooldown: true,
    description: '30-minute balanced workout',
  },
  intense45: {
    targetMinutes: 45,
    includeWarmup: true,
    includeCooldown: true,
    description: '45-minute comprehensive workout',
  },
  minimal15: {
    targetMinutes: 15,
    includeWarmup: false,
    includeCooldown: false,
    description: '15-minute core workout (no warmup/cooldown)',
  },
} as const;

/**
 * Generate workout from preset
 */
export function generateFromPreset(
  presetKey: keyof typeof TIME_BUCKET_PRESETS,
  equipment: string[],
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'elite',
  focusAreas?: string[]
): TimeBucketResult {
  const preset = TIME_BUCKET_PRESETS[presetKey];
  
  return generateTimeBucketWorkout({
    targetMinutes: preset.targetMinutes,
    equipment,
    difficulty,
    includeWarmup: preset.includeWarmup,
    includeCooldown: preset.includeCooldown,
    focusAreas,
  });
}
