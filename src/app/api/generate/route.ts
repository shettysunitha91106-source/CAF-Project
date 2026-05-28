import ZAI from 'z-ai-web-dev-sdk';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const zai = await ZAI.create();

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are an expert AI prompt engineer. Your job is to craft high-quality, professional system prompts for AI assistants based on business requirements. Generate a comprehensive, well-structured system prompt that is specific, actionable, and production-ready. The prompt should be detailed enough to guide AI behavior precisely. Output ONLY the system prompt text, nothing else.`
        },
        {
          role: 'user',
          content: `Generate a professional AI system prompt with these specifications:

**Business Context:**
- Industry: ${data.industry}
- Company Size: ${data.companySize}
- Target Audience: ${data.audience}

**AI Role & Purpose:**
- Role: ${data.aiRole}
- Primary Objective: ${data.objective}
- Key Responsibilities: ${data.responsibilities}

**Personality & Communication:**
- Tone: ${data.tone}
- Formality Level: ${data.formality}
- Communication Style: ${data.verbosity}

**Knowledge & Constraints:**
- Domain Expertise Required: ${data.expertise}
- Must Do: ${data.dos}
- Must Not Do: ${data.donts}
- Ethical Guidelines: ${data.ethicalGuidelines}

**Output Preferences:**
- Format: ${data.outputFormat}
- Structure: ${data.structure}
- Include Examples: ${data.includeExamples ? 'Yes' : 'No'}

Craft a comprehensive, production-ready system prompt that captures all these requirements. Make it specific, actionable, and professional.`
        }
      ],
      temperature: 0.7,
    });

    const generatedPrompt = completion.choices[0]?.message?.content || '';
    return NextResponse.json({ prompt: generatedPrompt });
  } catch (error: unknown) {
    console.error('Generation error:', error);
    return NextResponse.json({ error: 'Failed to generate prompt' }, { status: 500 });
  }
}
