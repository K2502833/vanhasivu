import { use, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { formatCondition, formatPrice, getBooks, getConditionWords } from '../api';
import { DEFAULT_CONDITIONS } from '../config';
import { CustomerContext } from '../CustomerContext';
import type { Book, LoadStatus } from '../types';

export default function BookDetailPage() {
  const { id } = useParams();
  const customer = use(CustomerContext);

  const [book, setBook] = useState<Book | null>(null);
  const [conditions, setConditions] = useState<Record<string, string>>(DEFAULT_CONDITIONS);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    if (customer === null || !id) return;
    const ctrl = new AbortController();
    setStatus('loading');
    setErrorMessage('');

    Promise.all([
      getConditionWords(customer, ctrl.signal),
      getBooks(customer, { limit: 100, signal: ctrl.signal }),
    ])
      .then(([condMap, listRes]) => {
        setConditions(condMap);
        const found = listRes.items.find((item) => String(item.id) === id) ?? null;
        setBook(found);
        setStatus('ready');
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setErrorMessage(err instanceof Error ? err.message : 'Could not load book details.');
        setStatus('error');
      });

    return () => ctrl.abort();
  }, [customer, id]);

  if (status === 'loading') {
    return <p className="status-box" role="status" aria-live="polite">Loading book details…</p>;
  }

  if (status === 'error') {
    return (
      <div className="status-box is-error" role="alert">
        <p>{errorMessage || 'Could not load book details.'}</p>
        <p><Link to="/">Back to Book Catalogue</Link></p>
      </div>
    );
  }

  if (!book) {
    return (
      <section className="status-box is-empty">
        <h1>Book not found</h1>
        <p>We could not find a book with ID “{id}” in the catalogue.</p>
        <p><Link className="btn-link" to="/">Back to Book Catalogue</Link></p>
      </section>
    );
  }

  const subjectsText =
    Array.isArray(book.subjects) && book.subjects.length > 0 ? book.subjects.join(', ') : 'General';

  return (
    <article className="book-detail">
      <p className="back-link"><Link to="/">← Back to Book Catalogue</Link></p>
      <h1>{book.title || 'Untitled book'}{book.year ? ` (${book.year})` : ''}</h1>

      <dl className="detail-list">
        <div><dt>Author</dt><dd>{book.author || 'Unknown'}</dd></div>
        <div><dt>Condition</dt><dd>{formatCondition(book.condition, conditions).replace(/^Condition:\s*/, '')}</dd></div>
        <div><dt>Price</dt><dd>{formatPrice(book.price)}</dd></div>
        <div><dt>Subjects</dt><dd>{subjectsText}</dd></div>
        <div><dt>Catalogue ID</dt><dd>{String(book.id)}</dd></div>
      </dl>

      {book.description && (
        <section className="detail-notes">
          <h2>Description</h2>
          <p>{book.description}</p>
        </section>
      )}

      <p className="detail-actions">
        <a className="btn-link" href="../contact.html">Ask about this book or send a wish</a>
      </p>
    </article>
  );
}
