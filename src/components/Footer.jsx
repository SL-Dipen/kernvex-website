import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import { BRAND, CONTACT } from '../config/brand.js';
import { Btn } from './Ui.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo onDark height={58} />
          <p>{BRAND.positioning}</p>
          <Btn to="/request-quotation">Request a Quote</Btn>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About KERNVEX</Link>
          <Link to="/board-of-directors">Board of Directors</Link>
          <Link to="/industries">Industries Served</Link>
          <Link to="/projects">Projects & Applications</Link>
          <Link to="/careers">Careers</Link>
        </div>
        <div>
          <h4>Solutions</h4>
          <Link to="/management-consultancy">Management Consultancy</Link>
          <Link to="/engineering-consultancy">Engineering Consultancy</Link>
          <Link to="/project-management">Project Management</Link>
          <Link to="/renewable-energy">Renewable Energy</Link>
          <Link to="/manufacturing">Manufacturing</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p className="f-row"><Icon name="mail" size={16} />{CONTACT.email}</p>
          <p className="f-row"><Icon name="phone" size={16} />{CONTACT.phone}</p>
          <p className="f-row"><Icon name="pin" size={16} />{CONTACT.address}</p>
          <Link to="/contact">Contact page</Link>
        </div>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.</span>
        <span>{BRAND.tagline}</span>
      </div>
      <div className="container footer-note">
        Demo build — imagery is illustrative only and does not depict KERNVEX facilities, staff, machinery or projects.
        Company details, specifications and claims are pending KERNVEX approval. <Link to="/image-credits">Image register & credits</Link>
      </div>
    </footer>
  );
}
