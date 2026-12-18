import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Directors from './pages/Directors.jsx';
import ManagementConsultancy from './pages/ManagementConsultancy.jsx';
import EngineeringConsultancy from './pages/EngineeringConsultancy.jsx';
import ProjectManagement from './pages/ProjectManagement.jsx';
import Manufacturing from './pages/Manufacturing.jsx';
import CapabilityDetail from './pages/CapabilityDetail.jsx';
import Fabrication from './pages/Fabrication.jsx';
import Products from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Renewable from './pages/Renewable.jsx';
import Industries from './pages/Industries.jsx';
import Quality from './pages/Quality.jsx';
import Projects from './pages/Projects.jsx';
import Careers from './pages/Careers.jsx';
import Contact from './pages/Contact.jsx';
import RFQ from './pages/RFQ.jsx';
import NotFound from './pages/NotFound.jsx';

import Credits from './pages/Credits.jsx';
import SmoothScroll from './components/SmoothScroll.jsx';

const TITLES = {
  '/': 'KERNVEX — Where Engineering Becomes Art',
};

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seg = pathname.split('/').filter(Boolean).pop();
    const name = seg ? seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : '';
    document.title = TITLES[pathname] || `${name} | KERNVEX`;
  }, [pathname]);

  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="main" key={pathname.split('/')[1]} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/board-of-directors" element={<Directors />} />
          <Route path="/management-consultancy" element={<ManagementConsultancy />} />
          <Route path="/engineering-consultancy" element={<EngineeringConsultancy />} />
          <Route path="/project-management" element={<ProjectManagement />} />
          <Route path="/manufacturing" element={<Manufacturing />} />
          <Route path="/manufacturing/:slug" element={<CapabilityDetail />} />
          <Route path="/fabrication-precision-engineering" element={<Fabrication />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/renewable-energy" element={<Renewable />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/quality-infrastructure" element={<Quality />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/request-quotation" element={<RFQ />} />
          <Route path="/image-credits" element={<Credits />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
