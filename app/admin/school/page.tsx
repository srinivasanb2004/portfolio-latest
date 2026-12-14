import Link from 'next/link';
import { requireOwner } from '@/lib/owner';
import DraftForm from './DraftForm';
import { fields } from '@/lib/draft-fields';
import { revisions, loadSchoolDraft } from '@/lib/school-draft';
import { restoreDraft } from './actions';
import styles from '../../workspace/workspace.module.css';

export const metadata = { title: 'Edit Smart Teacher Register', robots: { index: false, follow: false } };
const notices = { saved: 'Draft saved.', restored: 'Revision restored as a new draft.', invalid: 'Complete each field within its character limit.', conflict: 'A newer revision was saved. Review its contents before editing again.' };

export default async function Editor({ searchParams }: { searchParams: Promise<{ status?: string; inspect?: string }> }) {
  await requireOwner();
  const { revision, story } = await loadSchoolDraft();
  const { status, inspect } = await searchParams;
  const history = await revisions();
  const baseline = await loadSchoolDraft(0);
  const selected = inspect !== undefined && [0, ...history].includes(Number(inspect)) ? Number(inspect) : undefined;
  const snapshot = selected === undefined ? undefined : await loadSchoolDraft(selected);
  return <main className={styles.shell}>
    <Link href="/admin">Admin dashboard</Link>
    <h1>Smart Teacher Register</h1>
    <p>{revision ? 'Private draft · Revision ' + revision : 'Start a private draft from the public case study.'}</p>
    <nav><Link href="/v3-preview/draft/case-study">Preview case study</Link><Link href="/v3-preview/draft/simulator#v3-system">Preview simulator</Link></nav>
    {status && Object.hasOwn(notices, status) && <p role="status">{notices[status as keyof typeof notices]}</p>}
    <section><h2>Revision history</h2>
      <form><label>Inspect revision <select name="inspect" defaultValue={selected ?? revision}>
        {[...history, 0].map(id => <option key={id} value={id}>{id ? 'Revision ' + id : 'Published baseline'}</option>)}
      </select></label> <button>Compare revision</button></form>
      {snapshot && <div><h3>{selected ? 'Revision ' + selected : 'Published baseline'}</h3>
        {fields(snapshot.story).map((field, index) => {
          const original = fields(baseline.story)[index].value;
          return <div key={field.name}><strong>{field.layer ? 'Layer ' + field.layer + ' · ' : ''}{field.label}</strong>
            <p>{field.value}</p>{original !== field.value && <p>Published · {original}</p>}</div>;
        })}
        {selected !== revision && <form action={restoreDraft}>
          <input type="hidden" name="source" value={selected}/>
          <input type="hidden" name="revision" value={revision}/>
          <button>Restore as new draft</button>
        </form>}
      </div>}
    </section>
    <h2>Edit current draft</h2>
    <DraftForm key={revision} story={story} published={baseline.story} revision={revision}/>
  </main>;
}
