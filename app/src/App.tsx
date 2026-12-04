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
    </CustomerContext>
  );
}
