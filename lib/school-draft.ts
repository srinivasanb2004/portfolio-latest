import 'server-only';
import { mkdir, readdir, readFile, writeFile, link, unlink } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { prisma } from './prisma';
import type { Draft } from './draft-fields';
import { projectStories } from './portfolio';

const directory = process.env.PORTFOLIO_DRAFT_DIR || path.join(process.cwd(), '.portfolio-drafts');
const school = projectStories.find(story => story.id === 'school')!;
const database = process.env.VERCEL === '1' || process.env.PORTFOLIO_DRAFT_STORAGE === 'postgres';
const filename = (revision: number) => path.join(directory, 'school-' + revision + '.json');

export async function revisions(): Promise<number[]> {
  if (database) {
    const rows = await prisma.schoolDraftRevision.findMany({ select: { revision: true }, orderBy: { revision: 'desc' } });
    return rows.map(row => row.revision);
  }
  let files: string[];
  try { files = await readdir(directory); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    files = [];
  }
  return files.flatMap(file => {
    const match = file.match(/^school-(\d+)\.json$/);
    return match ? [Number(match[1])] : [];
  }).sort((a, b) => b - a);
}

export async function loadSchoolDraft(requested?: number) {
  const revision = requested ?? (await revisions())[0] ?? 0;
  let draft: Partial<Draft> = {};
  if (revision && database) {
    const row = await prisma.schoolDraftRevision.findUniqueOrThrow({ where: { revision } });
    draft = row.content as unknown as Draft;
  } else if (revision) {
    draft = JSON.parse(await readFile(filename(revision), 'utf8'));
  }
  return { revision, story: { ...school, ...draft } };
}

export function parseDraft(form: FormData): Draft {
  function field(name: string, limit: number) {
    const value = form.get(name);
    if (typeof value !== 'string' || !value.trim() || value.trim().length > limit) throw new Error('Invalid field');
    return value.trim();
  }
    const group = (key: string, limit: number): [string, string, string] => [
      field(key + '0', limit), field(key + '1', limit), field(key + '2', limit),
    ];
    return { summary: field('summary', 800), layers: group('layers', 80), flow: group('flow', 120), tools: group('tools', 120), details: group('details', 600) };
}

export async function appendDraft(revision: number, draft: Draft) {
  if (!Number.isSafeInteger(revision) || revision < 0) return 'invalid';
  if ((await loadSchoolDraft()).revision !== revision) return 'conflict';
  if (database) {
    const inserted = await prisma.schoolDraftRevision.createMany({
      data: [{ revision: revision + 1, content: draft }], skipDuplicates: true,
    });
    return inserted.count ? 'saved' : 'conflict';
  }
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const temporary = path.join(directory, randomUUID() + '.tmp');
  await writeFile(temporary, JSON.stringify(draft), { flag: 'wx', mode: 0o600 });
  try {
    // Linking a complete revision also prevents two open editors from overwriting each other.
    await link(temporary, filename(revision + 1));
    return 'saved';
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EEXIST') return 'conflict';
    throw error;
  } finally { await unlink(temporary); }
}
