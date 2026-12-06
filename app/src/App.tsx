import { Route, Routes } from 'react-router';
import Footer from './components/Footer';
import Header from './components/Header';
import { CUSTOMER_ID } from './config';
import { CustomerContext } from './CustomerContext';
import BookDetailPage from './pages/BookDetailPage';
import CataloguePage from './pages/CataloguePage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <CustomerContext value={CUSTOMER_ID}>
      <Header />
      <main id="main-content" className="container main-content">
        <Routes>
          <Route path="/" element={<CataloguePage />} />
          <Route path="/item/:id" element={<BookDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />

      <div id="shop-hours-popover" popover="auto" className="hours-popover">
        <h2>Shop Hours — Ähtäri</h2>
        <ul>
          <li>Mon–Fri: 10:00 – 17:30</li>
          <li>Saturday: 10:00 – 14:00</li>
          <li>Sunday: Closed</li>
        </ul>
        <p>Ostolantie 12, 63700 Ähtäri</p>
      </div>
    </CustomerContext>
  );
}
