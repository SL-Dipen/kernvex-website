import { useEffect, useId, useMemo, useRef, useState } from 'react';
import Icon from './Icon.jsx';

/** Close a popover on outside click / Escape. */
function useDismiss(open, setOpen, ref) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open, setOpen, ref]);
}

/* =====================================================================
   Select — themed replacement for <select> (the native list can't be styled)
   ===================================================================== */
export function Select({ value, onChange, options, placeholder = 'Select…', invalid = false, label }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const list = useRef(null);
  const btn = useRef(null);
  const typed = useRef({ s: '', t: 0 });
  const id = useId();
  useDismiss(open, setOpen, root);

  const openList = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const choose = (opt) => { onChange(opt); setOpen(false); btn.current?.focus(); };

  // keep the highlighted option in view
  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const onKey = (e) => {
    if (!open && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); openList(); return; }
    if (!open) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(options.length - 1, a + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(options.length - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(options[active]); }
    else if (e.key === 'Tab') setOpen(false);
    else if (e.key.length === 1) {
      // type-ahead
      const now = Date.now();
      typed.current = { s: (now - typed.current.t < 600 ? typed.current.s : '') + e.key.toLowerCase(), t: now };
      const i = options.findIndex((o) => o.toLowerCase().startsWith(typed.current.s));
      if (i >= 0) setActive(i);
    }
  };

  return (
    <div className={`kx-select ${open ? 'open' : ''} ${invalid ? 'invalid' : ''}`} ref={root}>
      <button
        ref={btn}
        type="button"
        className="kx-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-label={label ? `${label}: ${value || 'not selected'}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKey}
      >
        <span className={value ? '' : 'ph-text'}>{value || placeholder}</span>
        <Icon name="chevron" size={18} className="kx-chev" />
      </button>
      {open && (
        <ul className="kx-pop kx-list" role="listbox" id={id} ref={list} data-lenis-prevent tabIndex={-1}>
          {options.map((o, i) => (
            <li
              key={o}
              role="option"
              aria-selected={o === value}
              className={`${i === active ? 'active' : ''} ${o === value ? 'selected' : ''}`}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(o)}
            >
              <span>{o}</span>
              {o === value && <Icon name="check" size={16} stroke={2.4} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* =====================================================================
   DatePicker — themed calendar (value: 'YYYY-MM-DD')
   ===================================================================== */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const pad = (n) => String(n).padStart(2, '0');
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromISO = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export function DatePicker({ value, onChange, placeholder = 'Select a date', minToday = true, label }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const btn = useRef(null);
  useDismiss(open, setOpen, root);
  const today = startOfDay(new Date());
  const selected = value ? fromISO(value) : null;
  const [view, setView] = useState(() => selected || today);
  const [focus, setFocus] = useState(() => selected || today);

  const cells = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7; // Monday-first
    const start = new Date(first); start.setDate(1 - offset);
    return Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
  }, [view]);

  const disabled = (d) => minToday && d < today;
  const pick = (d) => { if (disabled(d)) return; onChange(toISO(d)); setOpen(false); btn.current?.focus(); };
  const shift = (months) => setView((v) => new Date(v.getFullYear(), v.getMonth() + months, 1));

  const openCal = () => { const base = selected || today; setView(base); setFocus(base); setOpen(true); };

  const onKey = (e) => {
    if (!open) { if (['Enter', ' ', 'ArrowDown'].includes(e.key)) { e.preventDefault(); openCal(); } return; }
    const move = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (move) {
      e.preventDefault();
      const d = new Date(focus); d.setDate(d.getDate() + move);
      setFocus(d);
      if (d.getMonth() !== view.getMonth()) setView(new Date(d.getFullYear(), d.getMonth(), 1));
    } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(focus); }
    else if (e.key === 'PageUp') { e.preventDefault(); shift(-1); }
    else if (e.key === 'PageDown') { e.preventDefault(); shift(1); }
  };

  const display = selected ? selected.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const canPrev = !minToday || new Date(view.getFullYear(), view.getMonth(), 1) > new Date(today.getFullYear(), today.getMonth(), 1);

  return (
    <div className={`kx-select kx-date ${open ? 'open' : ''}`} ref={root}>
      <button
        ref={btn}
        type="button"
        className="kx-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={label ? `${label}: ${display || 'not selected'}` : undefined}
        onClick={() => (open ? setOpen(false) : openCal())}
        onKeyDown={onKey}
      >
        <span className={display ? '' : 'ph-text'}>{display || placeholder}</span>
        <Icon name="calendar" size={18} className="kx-chev" />
      </button>
      {open && (
        <div className="kx-pop kx-cal" role="dialog" aria-label="Choose date" onKeyDown={onKey}>
          <div className="cal-head">
            <button type="button" className="cal-nav" onClick={() => shift(-1)} disabled={!canPrev} aria-label="Previous month"><Icon name="chevron" size={18} className="rot90" /></button>
            <strong>{MONTHS[view.getMonth()]} {view.getFullYear()}</strong>
            <button type="button" className="cal-nav" onClick={() => shift(1)} aria-label="Next month"><Icon name="chevron" size={18} className="rot-90" /></button>
          </div>
          <div className="cal-grid cal-days">{DAYS.map((d) => <span key={d}>{d}</span>)}</div>
          <div className="cal-grid" role="grid">
            {cells.map((d) => {
              const iso = toISO(d);
              const cls = [
                d.getMonth() !== view.getMonth() && 'out',
                iso === toISO(today) && 'today',
                value === iso && 'sel',
                toISO(focus) === iso && 'focus',
              ].filter(Boolean).join(' ');
              return (
                <button key={iso} type="button" className={`cal-day ${cls}`} disabled={disabled(d)}
                  onMouseDown={(e) => e.preventDefault()} onClick={() => pick(d)} aria-label={d.toDateString()} aria-pressed={value === iso}>
                  {d.getDate()}
                </button>
              );
            })}
          </div>
          <div className="cal-foot">
            <button type="button" onClick={() => { onChange(''); setOpen(false); }}>Clear</button>
            <button type="button" className="strong" onClick={() => pick(today)}>Today</button>
          </div>
        </div>
      )}
    </div>
  );
}
