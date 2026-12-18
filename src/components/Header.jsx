import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import { Btn } from './Ui.jsx';

const SOLUTIONS = [
  ['Management Consultancy', '/management-consultancy'],
  ['Engineering Consultancy', '/engineering-consultancy'],
  ['Project Management', '/project-management'],
  ['Renewable Energy', '/renewable-energy'],
];
const MANUF = [
  ['Manufacturing Capabilities', '/manufacturing'],
  ['Fabrication & Precision Engineering', '/fabrication-precision-engineering'],
  ['Products & Components', '/products'],
  ['Quality & Infrastructure', '/quality-infrastructure'],
];
const COMPANY = [
  ['About KERNVEX', '/about'],
  ['Board of Directors', '/board-of-directors'],
  ['Industries Served', '/industries'],
  ['Projects & Applications', '/projects'],
  ['Careers', '/careers'],
];

/**
 * Dropdown driven by state (not CSS :hover/:focus-within), so it closes as soon as an item is
 * chosen, on route change, on Escape and when focus or pointer leaves it.
 */
function Drop({ label, items }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const ref = useRef(null);
  const timer = useRef(null);
  const active = items.some(([, to]) => pathname === to || pathname.startsWith(`${to}/`));

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const enter = () => { clearTimeout(timer.current); setOpen(true); };
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(false), 140); };
  const close = () => { setOpen(false); document.activeElement?.blur(); };

  return (
    <div
      ref={ref}
      className={`nav-drop ${open ? 'open' : ''}`}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onBlur={(e) => { if (!ref.current?.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape') { setOpen(false); ref.current?.querySelector('button')?.focus(); } }}
    >
      <button className={`nav-link ${active ? 'active' : ''}`} aria-haspopup="true" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {label}<Icon name="chevron" size={14} className="caret" />
      </button>
      <div className="drop-panel" role="menu">
        {items.map(([t, to]) => <NavLink key={to} to={to} role="menuitem" onClick={close} tabIndex={open ? 0 : -1}>{t}</NavLink>)}
      </div>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const solidTop = false; // every page opens on a dark hero

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className={`header ${scrolled || solidTop ? 'solid' : ''} ${open ? 'open' : ''}`}>
        <div className="container header-in">
          <Link to="/" className="brand" aria-label="KERNVEX home"><Logo onDark tagline={false} height={38} /></Link>
          <nav className="nav" aria-label="Primary">
            <Drop label="Company" items={COMPANY} />
            <Drop label="Solutions" items={SOLUTIONS} />
            <Drop label="Manufacturing" items={MANUF} />
            <NavLink to="/industries" className="nav-link">Industries</NavLink>
            <NavLink to="/contact" className="nav-link">Contact</NavLink>
          </nav>
          <div className="header-cta"><Btn to="/request-quotation" icon="arrow">Request a Quote</Btn></div>
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </header>
      <div className={`drawer ${open ? 'show' : ''}`}>
        {[['Company', COMPANY], ['Solutions', SOLUTIONS], ['Manufacturing', MANUF]].map(([t, items]) => (
          <div key={t} className="drawer-group">
            <span className="drawer-title">{t}</span>
            {items.map(([l, to]) => <Link key={to} to={to}>{l}</Link>)}
          </div>
        ))}
        <div className="drawer-group">
          <Link to="/industries">Industries Served</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
        <Btn to="/request-quotation">Request a Quote</Btn>
      </div>
    </>
  );
}
