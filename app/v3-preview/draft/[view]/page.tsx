import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireOwner } from '@/lib/owner';
import { loadSchoolDraft } from '@/lib/school-draft';
import Experience from '../../Experience';
import CaseContent from '../../work/[id]/CaseContent';
import styles from '../../experience.module.css';

export default async function DraftPreview({ params }: { params: Promise<{ view: string }> }) {
  await requireOwner();
  const { view } = await params;
  if (view !== 'case-study' && view !== 'simulator') notFound();
  const { revision, story } = await loadSchoolDraft();
  return <>
    <nav aria-label="Private preview" className={styles.controls}>
      <Link href="/admin/school">Back to editor</Link>
      <span>Owner preview · {revision ? 'Revision ' + revision : 'Public baseline'}</span>
      <Link href={view === 'case-study' ? '/v3-preview/draft/simulator#v3-system' : '/v3-preview/draft/case-study'}>{view === 'case-study' ? 'View simulator' : 'View case study'}</Link>
    </nav>
    {view === 'case-study' ? <CaseContent story={story}/> : <Experience draft={story}/>}
  </>;
}
