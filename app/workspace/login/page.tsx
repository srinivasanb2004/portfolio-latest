import Link from 'next/link';
import { signIn } from '../actions';
import styles from '../workspace.module.css';

export const metadata = { title: 'Owner sign-in', robots: { index: false, follow: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <main className={styles.shell}>
    <h1>Owner sign-in</h1>
    <form action={signIn} className={styles.login}>
      <label htmlFor="owner-key">Workspace access key</label>
      <input id="owner-key" type="password" name="key" required maxLength={64} autoComplete="current-password" />
      {error && <p role="alert">The access key could not be verified.</p>}
      <button>Open workspace</button>
    </form>
    <Link href="/">Return to portfolio</Link>
  </main>;
}
