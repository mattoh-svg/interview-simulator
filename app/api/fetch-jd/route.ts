import { NextRequest } from 'next/server';
import { MAX_JD_LENGTH } from '@/lib/constants';

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();

    if (!url || typeof url !== 'string') {
      return Response.json({ error: 'Missing or invalid URL' }, { status: 400 });
    }

    // Basic URL validation
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
    } catch {
      return Response.json({ error: 'Invalid URL format' }, { status: 400 });
    }

    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      return Response.json({ error: 'Only HTTP/HTTPS URLs are supported' }, { status: 400 });
    }

    const response = await fetch(parsedUrl.toString(), {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; InterviewSimulator/1.0)',
        Accept: 'text/html,text/plain',
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return Response.json(
        { error: `Failed to fetch URL: HTTP ${response.status}` },
        { status: 422 }
      );
    }

    const contentType = response.headers.get('content-type') ?? '';
    const rawText = await response.text();

    let text: string;

    if (contentType.includes('text/html')) {
      // Strip HTML tags, collapse whitespace
      text = rawText
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, ' ')
        .trim();
    } else {
      text = rawText;
    }

    const trimmed = text.slice(0, MAX_JD_LENGTH);

    return Response.json({ text: trimmed });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to fetch job description';
    return Response.json({ error: message }, { status: 500 });
  }
}
