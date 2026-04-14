import Anthropic from '@anthropic-ai/sdk';
import { NextRequest } from 'next/server';
import {
  GENERATE_QUESTION_SYSTEM_PROMPT,
  buildGenerateQuestionUserPrompt,
} from '@/lib/prompts';
import type { GenerateQuestionRequest, GenerateQuestionResponse } from '@/types';

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const body: GenerateQuestionRequest = await req.json();

    if (!body.userProfile || !body.questionType || !body.difficulty) {
      return Response.json(
        { error: 'Missing required fields: userProfile, questionType, difficulty' },
        { status: 400 }
      );
    }

    const userPrompt = buildGenerateQuestionUserPrompt(body);

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1000,
      system: [
        {
          type: 'text',
          text: GENERATE_QUESTION_SYSTEM_PROMPT,
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [{ role: 'user', content: userPrompt }],
    });

    const content = response.content[0];
    if (content.type !== 'text') {
      return Response.json({ error: 'Unexpected response type from AI' }, { status: 500 });
    }

    let parsed: GenerateQuestionResponse;
    try {
      parsed = JSON.parse(content.text);
    } catch {
      return Response.json({ error: 'Failed to parse AI response as JSON' }, { status: 500 });
    }

    if (!parsed.question || !parsed.multipleChoiceOptions || !parsed.category || !parsed.tips) {
      return Response.json({ error: 'AI response missing required fields' }, { status: 500 });
    }

    return Response.json(parsed);
  } catch (err) {
    console.error('generate-question error:', err);
    const message = err instanceof Error ? err.message : 'Internal server error';
    return Response.json({ error: message }, { status: 500 });
  }
}
