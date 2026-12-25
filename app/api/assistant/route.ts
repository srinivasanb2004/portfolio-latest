import { documents, findSection } from '@/lib/assistant/documents';
import { localAnswer, retrieve } from '@/lib/assistant/knowledge';
import { generate, generationEnabled, semanticSearch, vectorEnabled } from '@/lib/assistant/provider';

const maxBytes = 4096;

async function parseRequest(request: Request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return;
  const reader = request.body?.getReader();
  if (!reader) return;
  const decoder = new TextDecoder();
  let size = 0;
  let json = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > maxBytes) {
      await reader.cancel();
      return;
    }
    json += decoder.decode(value, { stream: true });
  }
  return JSON.parse(json + decoder.decode());
}

// Bound paid requests per running instance. Local answers stay available at the limit.
let windowEnds = 0;
let calls = 0;
function allowGeneration() {
  if (Date.now() >= windowEnds) {
    windowEnds = Date.now() + 60000;
    calls = 0;
  }
  return ++calls <= 20;
}

export async function POST(request: Request) {
  const body = await parseRequest(request).catch(() => null);
  const question = typeof body?.question === 'string' ? body.question.trim() : '';
  if (!question || question.length > 500) {
    return Response.json({ error: 'Enter a question of up to 500 characters.' }, { status: 400 });
  }

  const doc = documents.find(item => item.id === body.document);
  if (body.document !== undefined && !doc) {
    return Response.json({ error: 'Unknown document.' }, { status: 400 });
  }
  const match = doc && findSection(doc.id, question);
  const local = doc
    ? match ? [{
        id: doc.id, label: doc.name + ' · ' + match.title, href: '/#study-' + doc.id,
        text: match.title + ' — ' + match.text, keywords: '',
      }] : []
    : retrieve(question, body.previous);
  let sources = local;
  let text = doc
    ? match?.text ?? 'No matching passage. Try a phrase from the selected study.'
    : localAnswer(local, question);
  let mode = 'local';
  if (generationEnabled && (!doc || match) && allowGeneration()) {
    const signal = AbortSignal.any([request.signal, AbortSignal.timeout(9000)]);
    try {
      const context = vectorEnabled && !local.length
        ? await semanticSearch(question, signal).catch(() => [])
        : local;
      if (context.length) {
        const answer = await generate(question, context, signal);
        if (answer === 'UNKNOWN' && !doc) {
          sources = [];
          text = localAnswer([], question);
        } else if (answer !== 'UNKNOWN') {
          text = answer;
          sources = context;
          mode = 'generated';
        }
      }
    } catch {
      // The catalog remains usable when the provider times out or is unavailable.
    }
  }
  return Response.json({
    text, mode, section: match?.index,
    sources: sources.map(({ id, label, href }) => ({ id, label, href })),
  }, { headers: { 'Cache-Control': 'no-store' } });
}
