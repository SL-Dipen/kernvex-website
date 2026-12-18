// Form helpers (kept out of Forms.jsx so React Fast Refresh works: component files should export only components).
export const ACCEPT = ['.pdf', '.jpg', '.jpeg', '.png', '.dwg', '.dxf', '.step', '.stp', '.iges', '.igs', '.zip'];
export const MAX_MB = 10;
export const MAX_FILES = 5;

/** Drag-and-drop upload with type / size / count limits (brief §9). Files stay in the browser (demo). */
export const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const makeRef = (prefix) => {
  const d = new Date();
  const r = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}-${r}`;
};
export const saveLocal = (key, record) => {
  try {
    const all = JSON.parse(localStorage.getItem(key) || '[]');
    all.push(record);
    localStorage.setItem(key, JSON.stringify(all));
  } catch { /* demo storage only */ }
};
