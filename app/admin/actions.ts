'use server';

import { redirect } from 'next/navigation';
import { requireOwner } from '@/lib/owner';
import { refreshIndex } from '@/lib/assistant/provider';

export async function rebuildSearch() {
  await requireOwner();
  try {
    await refreshIndex();
  } catch {
    redirect('/admin?search=failed');
  }
  redirect('/admin?search=ready');
}
