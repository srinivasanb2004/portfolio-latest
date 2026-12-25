import Link from 'next/link';
import { requireOwner } from '@/lib/owner';
import { projectStories } from '@/lib/portfolio';
import { signOut } from './actions';
import styles from './workspace.module.css';

export const metadata = { title: 'Developer workspace', robots: { index: false, follow: false } };

export default async function Workspace() {
  await requireOwner();
  return <main className={styles.shell}>
    <h1>Developer workspace</h1>
    <nav aria-label="Workspace"><Link href="/admin">Admin dashboard</Link><Link href="/v3-preview">Cinematic preview</Link></nav>
    <h2>Architecture studies</h2>
    <ul>{projectStories.map(project => <li key={project.id}>
      <h3>{project.name}</h3><p>{project.scope}</p>
      <a href={'/#architecture-' + project.id}>Inspect architecture</a> {project.repo && <>· <a href={project.repo}>Source repository</a></>}
    </li>)}</ul>
    <form action={signOut}><button>Sign out</button></form>
  </main>;
}
