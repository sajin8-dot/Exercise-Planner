import { NextRequest, NextResponse } from 'next/server';
import { ExercisePlannerParamsSchema } from '@/lib/schemas/exercise-params';
import { generateExercisePlan } from '@/lib/exercise-generator';

/**
 * POST /api/generate
 * Generate a personalized exercise plan based on user parameters
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input parameters
    const validation = ExercisePlannerParamsSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json(
        { 
          error: 'Invalid parameters', 
          details: validation.error.issues 
        },
        { status: 400 }
      );
    }
    
    // Generate the exercise plan
    const plan = await generateExercisePlan(validation.data);
    
    return NextResponse.json({
      success: true,
      plan,
    });
    
  } catch (error) {
    console.error('Error generating exercise plan:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/generate
 * Return API documentation
 */
export async function GET() {
  return NextResponse.json({
    endpoint: '/api/generate',
    method: 'POST',
    description: 'Generate a personalized exercise plan',
    exampleRequest: {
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
      },
    },
  });
}
