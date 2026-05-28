import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const prompts = await db.prompt.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(prompts);
  } catch (error) {
    console.error('Fetch prompts error:', error);
    return NextResponse.json({ error: 'Failed to fetch prompts' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const prompt = await db.prompt.create({ data });
    return NextResponse.json(prompt);
  } catch (error) {
    console.error('Save prompt error:', error);
    return NextResponse.json({ error: 'Failed to save prompt' }, { status: 500 });
  }
}
