'use client';

import { useState } from 'react';
import type { TimeBucketResult } from '@/lib/time-bucket-generator';
import { generateFromPreset } from '@/lib/time-bucket-generator';

export default function WorkoutBuilder() {
  const [duration, setDuration] = useState<20 | 30>(20);
  const [equipment, setEquipment] = useState<string[]>(['none']);
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [focusAreas, setFocusAreas] = useState<string[]>([]);
  const [workout, setWorkout] = useState<TimeBucketResult | null>(null);
  const [loading, setLoading] = useState(false);

  const equipmentOptions = [
    { value: 'none', label: 'No Equipment (Bodyweight)' },
    { value: 'dumbbells', label: 'Dumbbells' },
    { value: 'resistance_bands', label: 'Resistance Bands' },
    { value: 'barbell', label: 'Barbell' },
    { value: 'kettlebell', label: 'Kettlebell' },
    { value: 'pull_up_bar', label: 'Pull-Up Bar' },
    { value: 'bench', label: 'Weight Bench' },
    { value: 'full_gym', label: 'Full Gym Access' },
  ];

  const focusOptions = [
    'chest', 'back', 'shoulders', 'arms', 'legs', 'core', 'cardio'
  ];

  const handleGenerate = () => {
    setLoading(true);
    
    // Simulate brief loading for UX
    setTimeout(() => {
      const preset = duration === 20 ? 'quick20' : 'standard30';
      const result = generateFromPreset(preset, equipment, difficulty, focusAreas.length > 0 ? focusAreas : undefined);
      setWorkout(result);
      setLoading(false);
    }, 500);
  };

  const toggleEquipment = (value: string) => {
    setEquipment(prev => {
      if (value === 'full_gym') {
        return ['full_gym'];
      }
      const filtered = prev.filter(e => e !== 'full_gym');
      if (filtered.includes(value)) {
        const remaining = filtered.filter(e => e !== value);
        return remaining.length > 0 ? remaining : ['none'];
      }
      return [...filtered.filter(e => e !== 'none'), value];
    });
  };

  const toggleFocus = (area: string) => {
    setFocusAreas(prev => 
      prev.includes(area) 
        ? prev.filter(a => a !== area)
        : [...prev, area]
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Build Your Workout
        </h2>

        {/* Duration Selection */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3">
            ⏱️ Workout Duration
          </label>
          <div className="flex gap-4">
            <button
              onClick={() => setDuration(20)}
              className={`flex-1 py-4 px-6 rounded-lg font-semibold transition ${
                duration === 20
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              20 Minutes
            </button>
            <button
              onClick={() => setDuration(30)}
              className={`flex-1 py-4 px-6 rounded-lg font-semibold transition ${
                duration === 30
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              30 Minutes
            </button>
          </div>
        </div>

        {/* Equipment Selection */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3">
            🏋️ Available Equipment
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {equipmentOptions.map(option => (
              <button
                key={option.value}
                onClick={() => toggleEquipment(option.value)}
                className={`py-3 px-4 rounded-lg text-sm font-medium transition ${
                  equipment.includes(option.value)
                    ? 'bg-indigo-600 text-white shadow'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Selection */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3">
            📊 Fitness Level
          </label>
          <div className="flex gap-4">
            {(['beginner', 'intermediate', 'advanced'] as const).map(level => (
              <button
                key={level}
                onClick={() => setDifficulty(level)}
                className={`flex-1 py-3 px-4 rounded-lg font-medium capitalize transition ${
                  difficulty === level
                    ? 'bg-indigo-600 text-white shadow'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Focus Areas (Optional) */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3">
            🎯 Focus Areas <span className="text-sm font-normal text-gray-500">(Optional)</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {focusOptions.map(area => (
              <button
                key={area}
                onClick={() => toggleFocus(area)}
                className={`py-2 px-4 rounded-full text-sm font-medium capitalize transition ${
                  focusAreas.includes(area)
                    ? 'bg-indigo-600 text-white shadow'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-4 px-6 rounded-lg transition shadow-lg hover:shadow-xl"
        >
          {loading ? 'Generating...' : '🚀 Generate My Workout'}
        </button>
      </div>

      {/* Workout Results */}
      {workout && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Your {duration}-Minute Workout
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Total Duration: {workout.totalDuration} minutes
                {workout.unused > 0 && ` (${workout.unused} min unused)`}
              </p>
            </div>
            <button
              onClick={handleGenerate}
              className="text-indigo-600 hover:text-indigo-700 font-semibold"
            >
              🔄 Regenerate
            </button>
          </div>

          {/* Breakdown */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {workout.breakdown.warmup}m
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Warmup</div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {workout.breakdown.main}m
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Main Workout</div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {workout.breakdown.cooldown}m
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Cooldown</div>
            </div>
          </div>

          {/* Exercise List */}
          <div className="space-y-4">
            {workout.exercises.map((exercise, index) => (
              <div
                key={`${exercise.id}-${index}`}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                      {index + 1}. {exercise.name}
                    </h4>
                    <div className="flex gap-2 mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        exercise.category === 'warmup' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' :
                        exercise.category === 'cooldown' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300' :
                        exercise.category === 'cardio' ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' :
                        'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                      }`}>
                        {exercise.category}
                      </span>
                      <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                        {exercise.muscleGroups.join(', ')}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                      {(exercise as any).durationMinutes || 5}m
                    </div>
                  </div>
                </div>
                
                {exercise.sets && exercise.reps && (
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    <strong>{exercise.sets} sets</strong> × <strong>{exercise.reps} reps</strong>
                    {exercise.restSeconds && <span> • {exercise.restSeconds}s rest</span>}
                  </div>
                )}
                
                {exercise.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    {exercise.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Tips */}
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">💡 Tips</h4>
            <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1 list-disc list-inside">
              <li>Focus on proper form over speed</li>
              <li>Stay hydrated throughout your workout</li>
              <li>Listen to your body and rest if needed</li>
              <li>Track your progress each session</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
