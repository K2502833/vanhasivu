import { use } from 'react';
import { CustomerContext } from '../CustomerContext';

export default function Footer() {
  const customer = use(CustomerContext);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          <strong>Antikvariaatti Vanha Sivu</strong> · Ostolantie 12, 63700 Ähtäri ·
          Tel. +358 40 555 0194
        </p>
        <p className="footer-meta">
          React catalogue view (E5) · Course API customer {customer}
        </p>
      </div>
    </footer>
  );
}
