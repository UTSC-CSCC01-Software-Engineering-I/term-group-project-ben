import { getAllWorkoutPlans } from '@/app/models/Workout';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const result = await getAllWorkoutPlans();

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error('Database query failed:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
