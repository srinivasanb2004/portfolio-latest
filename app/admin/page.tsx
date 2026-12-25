import Link from 'next/link';
import { requireOwner } from '@/lib/owner';
import { projects, projectStories, experience, certifications } from '@/lib/portfolio';
import { vectorEnabled } from '@/lib/assistant/provider';
import { rebuildSearch } from './actions';
import { signOut } from '../workspace/actions';
import styles from '../workspace/workspace.module.css';

export const metadata = { title: 'Admin dashboard', robots: { index: false, follow: false } };

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ search?: string }> }) {
  await requireOwner();
  const { search } = await searchParams;
  return <main className={styles.shell}>
    <h1>Admin dashboard</h1>
    <nav aria-label="Administration"><Link href="/workspace">Developer workspace</Link><Link href="/">Public portfolio</Link></nav>
    {vectorEnabled && <form action={rebuildSearch}>
      <h2>SB.AI search</h2>
      <p>Refresh the public portfolio embeddings after editing the catalog.</p>
      <button>Rebuild search index</button>
      {search && <p role="status">{search === 'ready' ? 'Search index refreshed.' : 'Index refresh failed. Check the database and provider setup.'}</p>}
    </form>}
    <h2>Case study drafts</h2>
    <Link href="/admin/school">Edit Smart Teacher Register</Link>
    <h2>Content inventory</h2>
    <p>{projects.length} projects · {projectStories.length} architecture studies · {experience.length} roles · {certifications.length} certifications</p>
    <ul>{projects.map(project => <li key={project.id}>
      <h3>{project.title}</h3>
      <p>{project.tech.join(' / ')}</p>
      <a href={project.demo}>Review demo</a> {project.github && <>· <a href={project.github}>Review source</a></>}
    </li>)}</ul>
    <form action={signOut}><button>Sign out</button></form>
  </main>;
}
