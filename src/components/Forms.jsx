import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { ACCEPT, MAX_MB, MAX_FILES } from './formUtils.js';

export function Field({ label, error, required, children, hint, full, as: Tag = 'label' }) {
  return (
    <Tag className={`field ${full ? 'full' : ''} ${error ? 'has-error' : ''}`}>
      <span className="field-label">{label}{required && <i aria-hidden="true"> *</i>}</span>
      {children}
      {hint && !error && <small className="hint">{hint}</small>}
      {error && <small className="err" role="alert">{error}</small>}
    </Tag>
  );
}

export function FileDrop({ files, setFiles }) {
  const input = useRef(null);
  const [drag, setDrag] = useState(false);
  const [msg, setMsg] = useState('');

  const add = (list) => {
    const next = [...files];
    const errors = [];
    for (const f of Array.from(list)) {
      const ext = '.' + f.name.split('.').pop().toLowerCase();
      if (!ACCEPT.includes(ext)) errors.push(`${f.name}: file type not allowed`);
      else if (f.size > MAX_MB * 1024 * 1024) errors.push(`${f.name}: larger than ${MAX_MB} MB`);
      else if (next.length >= MAX_FILES) errors.push(`Maximum ${MAX_FILES} files`);
      else if (!next.some((x) => x.name === f.name && x.size === f.size)) next.push(f);
    }
    setFiles(next);
    setMsg(errors.join(' · '));
  };

  return (
    <div>
      <div
        className={`drop ${drag ? 'drag' : ''}`}
        onClick={() => input.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files); }}
        role="button" tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && input.current?.click()}
      >
        <Icon name="upload" size={28} />
        <strong>Drop drawings or documents here, or browse</strong>
        <span>PDF, JPG, PNG, DWG, DXF, STEP, IGES, ZIP · up to {MAX_MB} MB each · max {MAX_FILES} files</span>
        <input ref={input} type="file" multiple hidden accept={ACCEPT.join(',')} onChange={(e) => { add(e.target.files); e.target.value = ''; }} />
      </div>
      {msg && <small className="err" role="alert">{msg}</small>}
      {files.length > 0 && (
        <ul className="files">
          {files.map((f) => (
            <li key={f.name + f.size}>
              <Icon name="file" size={18} />
              <span>{f.name}</span>
              <em>{(f.size / 1024 / 1024).toFixed(2)} MB</em>
              <button type="button" onClick={() => setFiles(files.filter((x) => x !== f))} aria-label={`Remove ${f.name}`}><Icon name="close" size={16} /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
