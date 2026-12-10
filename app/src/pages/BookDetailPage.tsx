import { skipToken, useQuery, useQueryClient } from '@tanstack/react-query';
import { use } from 'react';
import { Link, useParams } from 'react-router';
import { ApiError, formatCondition, formatPrice, getAllBooks, getConditionWords } from '../api';
import { DEFAULT_CONDITIONS } from '../config';
import { CustomerContext } from '../CustomerContext';
import type { Book } from '../types';

export default function BookDetailPage() {
  const { id } = useParams();
  const customer = use(CustomerContext);
  const queryClient = useQueryClient();

  const cachedPages = queryClient.getQueriesData<{ pages: Array<{ items: Book[] }> }>({
    queryKey: ['books', customer, 'list'],
  });
  const cachedFromList =
    cachedPages
      .flatMap(([, data]) => data?.pages.flatMap((p) => p.items) ?? [])
      .find((item) => String(item.id) === id) ?? undefined;

  const conditionsQuery = useQuery({
    queryKey: ['customer', customer],
    queryFn: customer !== null ? ({ signal }) => getConditionWords(customer, signal) : skipToken,
  });

  const allBooksQuery = useQuery({
    queryKey: ['books', customer, 'all'],
    queryFn: customer !== null && !cachedFromList ? ({ signal }) => getAllBooks(customer, signal) : skipToken,
  });

  const conditions = conditionsQuery.data ?? DEFAULT_CONDITIONS;
  const book = cachedFromList ?? allBooksQuery.data?.find((item) => String(item.id) === id) ?? null;

  if (!cachedFromList && allBooksQuery.isPending) {
    return (
      <p className="status-box" role="status" aria-live="polite">
        Loading book details{allBooksQuery.failureCount > 0 ? ` — retrying (${allBooksQuery.failureCount}/3)…` : '…'}
      </p>
    );
  }

  if (!cachedFromList && allBooksQuery.isError) {
    const err = allBooksQuery.error;
    const msg = err instanceof ApiError
      ? `Could not load book details (HTTP ${err.status}).`
      : err instanceof Error ? err.message : 'Could not load book details.';
    return (
      <div className="status-box is-error" role="alert">
        <p>{msg}</p>
        <p><button type="button" className="btn" onClick={() => void allBooksQuery.refetch()}>Try again</button></p>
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

  const subjectsText = Array.isArray(book.subjects) && book.subjects.length > 0 ? book.subjects.join(', ') : 'General';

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
