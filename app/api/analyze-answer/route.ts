import Anthropic from '@anthropic-ai/sdk';
import { NextRequest } from 'next/server';
import {
  ANALYZE_ANSWER_SYSTEM_PROMPT,
  buildProfileBlock,
  buildQuestionAnswerBlock,
} from '@/lib/prompts';
import type { AnalyzeAnswerRequest, FeedbackStreamChunk } from '@/types';

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const body: AnalyzeAnswerRequest = await req.json();

    if (!body.question || !body.answer || !body.questionType || !body.userProfile) {
      return Response.json(
        { error: 'Missing required fields: question, answer, questionType, userProfile' },
        { status: 400 }
      );
    }

    const profileBlock = buildProfileBlock(body.userProfile);
    const qaBlock = buildQuestionAnswerBlock(body.question, body.answer, body.questionType);

    const readable = new ReadableStream({
      async start(controller) {
        const enc = new TextEncoder();

        const emit = (chunk: FeedbackStreamChunk) => {
          controller.enqueue(enc.encode(`data: ${JSON.stringify(chunk)}\n\n`));
        };

        try {
          const stream = client.messages.stream({
            model: 'claude-sonnet-4-6',
            max_tokens: 1800,
            system: [
              {
                type: 'text',
                text: ANALYZE_ANSWER_SYSTEM_PROMPT,
                cache_control: { type: 'ephemeral' },
              },
            ],
            messages: [
              {
                role: 'user',
                content: [
                  {
                    type: 'text',
                    text: profileBlock,
                    cache_control: { type: 'ephemeral' },
                  },
                  {
                    type: 'text',
                    text: qaBlock,
                  },
                ],
              },
            ],
          });

          for await (const event of stream) {
            if (
              event.type === 'content_block_delta' &&
              event.delta.type === 'text_delta'
            ) {
              emit({ type: 'delta', text: event.delta.text });
            }
          }

          emit({ type: 'done' });
          controller.close();
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Stream error';
          emit({ type: 'error', error: message });
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      },
    });
  } catch (err) {
    console.error('analyze-answer error:', err);
    const message = err instanceof Error ? err.message : 'Internal server error';
    return Response.json({ error: message }, { status: 500 });
  }
}
