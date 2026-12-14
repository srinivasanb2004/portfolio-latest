'use client';

import { useState } from 'react';
import { fields, type Draft } from '@/lib/draft-fields';
import { saveDraft } from './actions';
import styles from '../../workspace/workspace.module.css';

function values(draft: Draft) {
  return Object.fromEntries(fields(draft).map(field => [field.name, field.value]));
}

export default function DraftForm({ story, published, revision }: { story: Draft; published: Draft; revision: number }) {
  const [base, setBase] = useState(values(story));
  const [input, setInput] = useState(base);
  const [version, setVersion] = useState(revision);
  const [conflicts, setConflicts] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const baseline = values(published);
  async function submit(form: FormData) {
    setBusy(true);
    try {
      const result = await saveDraft(form);
      if (result.status === 'conflict') {
        const latest = values(result.latest.story);
        const merged = { ...input };
        const overlaps = [];
        for (const name of Object.keys(latest)) {
          if (input[name] === base[name]) merged[name] = latest[name];
          else if (latest[name] !== base[name] && latest[name] !== input[name]) overlaps.push(name);
        }
        setBase(latest);
        setInput(merged);
        setVersion(result.latest.revision);
        setConflicts(overlaps);
        setNotice('Another tab saved revision ' + result.latest.revision + '. Review the combined changes and save again.');
      } else setNotice('Check the length and contents of each field.');
    } finally { setBusy(false); }
  }
  return <form className={styles.editor} action={submit}>
    <input type="hidden" name="revision" value={version}/>
    <p role="status">{notice}</p>
    {fields(story).map(({ name, label, limit, layer }) => <div key={name}>
      {name.startsWith('layers') && <h3>Architecture layer {layer}</h3>}
      <label>{label}<textarea name={name} value={input[name]} required maxLength={limit} readOnly={busy}
        onChange={event => setInput({ ...input, [name]: event.target.value })}/></label>
      {input[name] !== baseline[name] && <p><strong>Published</strong> · {baseline[name]}</p>}
      {conflicts.includes(name) && <fieldset><legend>Conflict in {label.toLowerCase()}</legend>
        <p>Latest saved text · {base[name]}</p>
        <button type="button" onClick={() => setConflicts(conflicts.filter(key => key !== name))}>Keep editor text</button>
        <button type="button" onClick={() => { setInput({ ...input, [name]: base[name] }); setConflicts(conflicts.filter(key => key !== name)); }}>Use saved text</button>
      </fieldset>}
    </div>)}
    <button disabled={busy || conflicts.length > 0}>{busy ? 'Saving…' : 'Save private draft'}</button>
  </form>;
}
