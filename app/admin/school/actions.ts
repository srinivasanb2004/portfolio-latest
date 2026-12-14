'use server';

import { redirect } from 'next/navigation';
import { requireOwner } from '@/lib/owner';
import { appendDraft, loadSchoolDraft, parseDraft, revisions } from '@/lib/school-draft';

export async function saveDraft(form: FormData) {
  await requireOwner();
  let draft;
  try { draft = parseDraft(form); } catch { return { status: 'invalid' as const }; }
  const revision = Number(form.get('revision'));
  const status = await appendDraft(revision, draft);
  if (status === 'conflict') return { status, latest: await loadSchoolDraft() } as const;
  if (status === 'invalid') return { status } as const;
  redirect('/admin/school?status=saved');
}

export async function restoreDraft(form: FormData) {
  await requireOwner();
  const source = Number(form.get('source'));
  if (!form.has('source') || !form.has('revision') || !(source === 0 || (await revisions()).includes(source))) {
    redirect('/admin/school?status=invalid');
  }
  const { story: { summary, layers, flow, tools, details } } = await loadSchoolDraft(source);
  const status = await appendDraft(Number(form.get('revision')), { summary, layers, flow, tools, details });
  redirect('/admin/school?status=' + (status === 'saved' ? 'restored' : status));
}
