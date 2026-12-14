'use server';

import { redirect } from 'next/navigation';
import { closeSession, openSession } from '@/lib/owner';

export async function signIn(form: FormData) {
  if (!await openSession(form.get('key'))) redirect('/workspace/login?error=1');
  redirect('/workspace');
}

export async function signOut() {
  await closeSession();
  redirect('/workspace/login');
}
