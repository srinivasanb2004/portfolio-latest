import 'server-only';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const cookieName = 'portfolio_owner';
const lifetime = 60 * 60;

function ownerKey() {
  const value = process.env.PORTFOLIO_OWNER_KEY;
  return value && /^[a-f0-9]{64}$/i.test(value) ? value : undefined;
}

function equal(left: string, right: string) {
  const hash = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(hash(left), hash(right));
}

function signature(payload: string, key: string) {
  return createHmac('sha256', key).update('portfolio-owner:' + payload).digest('hex');
}

export async function openSession(input: FormDataEntryValue | null) {
  const key = ownerKey();
  if (!key || typeof input !== 'string' || input.length !== 64 || !equal(input, key)) return false;
  const expires = Math.floor(Date.now() / 1000) + lifetime;
  const payload = expires + '.' + randomBytes(16).toString('hex');
  (await cookies()).set(cookieName, payload + '.' + signature(payload, key), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: lifetime,
  });
  return true;
}

export async function closeSession() {
  (await cookies()).delete(cookieName);
}

export async function requireOwner() {
  const cookie = (await cookies()).get(cookieName)?.value;
  const key = ownerKey();
  const match = cookie?.match(/^(\d{10})\.([a-f0-9]{32})\.([a-f0-9]{64})$/);
  if (!key || !match || Number(match[1]) <= Date.now() / 1000 ||
      !equal(match[3], signature(match[1] + '.' + match[2], key))) {
    redirect('/workspace/login');
  }
}
