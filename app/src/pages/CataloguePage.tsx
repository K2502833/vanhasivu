import { use, useEffect, useState } from 'react';
import { formatCondition, formatPrice, getBooks, getConditionWords } from '../api';
import BookCard from '../components/BookCard';
import { DEFAULT_CONDITIONS } from '../config';
import { CustomerContext } from '../CustomerContext';
import type { Book, LoadStatus } from '../types';

const STORAGE_KEY = 'vanhasivu_react_catalogue_state';

function readInitialFilters(): { q: string; sort: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { q: '', sort: '' };
    const parsed = JSON.parse(raw) as { q?: unknown; sort?: unknown };
    return {
      q: typeof parsed.q === 'string' ? parsed.q : '',
      sort: typeof parsed.sort === 'string' ? parsed.sort : '',
    };
  } catch {
    return { q: '', sort: '' };
  }
}

export default function CataloguePage() {
  const customer = use(CustomerContext);
  const initial = readInitialFilters();

  const [searchInput, setSearchInput] = useState<string>(initial.q);
  const [appliedQuery, setAppliedQuery] = useState<string>(initial.q);
  const [sort, setSort] = useState<string>(initial.sort);
  const [conditions, setConditions] = useState<Record<string, string>>(DEFAULT_CONDITIONS);
  const [books, setBooks] = useState<Book[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [loadingMore, setLoadingMore] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ q: appliedQuery, sort }));
    } catch {}
  }, [appliedQuery, sort]);

  useEffect(() => {
    if (customer === null) return;
    const ctrl = new AbortController();
    getConditionWords(customer, ctrl.signal)
      .then((map) => setConditions(map))
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
      });
    return () => ctrl.abort();
  }, [customer]);

  useEffect(() => {
    if (customer === null) return;
    const ctrl = new AbortController();
    setStatus('loading');
    setErrorMessage('');

    getBooks(customer, { q: appliedQuery, sort, limit: 20, signal: ctrl.signal })
      .then((res) => {
        setBooks(res.items);
        setTotal(res.total);
        setNextCursor(res.next);
        setStatus('ready');
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setErrorMessage(err instanceof Error ? err.message : 'Could not load the book catalogue.');
        setStatus('error');
      });

    return () => ctrl.abort();
  }, [customer, appliedQuery, sort]);

  function handleSearchSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAppliedQuery(searchInput.trim());
  }

  function handleReset() {
    setSearchInput('');
    setAppliedQuery('');
    setSort('');
  }

  async function handleShowMore() {
    if (customer === null || !nextCursor || loadingMore) return;
    setLoadingMore(true);
    try {
      const res = await getBooks(customer, { q: appliedQuery, sort, cursor: nextCursor, limit: 20 });
      setBooks((prev) => [...prev, ...res.items]);
      setTotal(res.total);
      setNextCursor(res.next);
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not load more books right now.');
      setStatus('error');
    } finally {
      setLoadingMore(false);
    }
  }

  const featuredBook = books.length > 0 ? books[0] : null;

  return (
    <section aria-labelledby="catalogue-heading">
      <h1 id="catalogue-heading">Book Catalogue</h1>
      <p className="lead">
        Browse second-hand books available at Antikvariaatti Vanha Sivu in Ähtäri.
      </p>

      <form className="controls-bar" onSubmit={handleSearchSubmit}>
        <div className="control-group">
          <label htmlFor="book-search">Search books</label>
          <input
            id="book-search"
            type="search"
            placeholder="Title, author, or subject…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>

        <div className="control-group">
          <label htmlFor="sort-select">Sort by</label>
          <select id="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Default order</option>
            <option value="title">Title (A–Z)</option>
            <option value="-title">Title (Z–A)</option>
            <option value="price">Price (low to high)</option>
            <option value="-price">Price (high to low)</option>
            <option value="-year">Year (newest first)</option>
            <option value="year">Year (oldest first)</option>
          </select>
        </div>

        <div className="control-actions">
          <button type="submit" className="btn">Search</button>
          {(appliedQuery !== '' || sort !== '') && (
            <button type="button" className="btn btn-secondary" onClick={handleReset}>Clear</button>
          )}
        </div>
      </form>

      {status === 'loading' && (
        <p className="status-box" role="status" aria-live="polite">Loading books from catalogue…</p>
      )}

      {status === 'error' && (
        <div className="status-box is-error" role="alert">
          <p>{errorMessage || 'Could not load the book catalogue.'}</p>
          <button type="button" className="btn" onClick={() => setAppliedQuery((prev) => prev)}>Try again</button>
        </div>
      )}

      {status === 'ready' && books.length === 0 && (
        <div className="status-box is-empty" role="status">
          <p>No books matched your search{appliedQuery ? ` for “${appliedQuery}”` : ''}.</p>
          {(appliedQuery !== '' || sort !== '') && (
            <button type="button" className="btn" onClick={handleReset}>Reset search and filters</button>
          )}
        </div>
      )}

      {status === 'ready' && books.length > 0 && (
        <>
          <p className="results-summary" role="status" aria-live="polite">
            Showing {books.length} of {total} books
          </p>

          {featuredBook && (
            <aside className="featured-banner" aria-label="Shelf highlight">
              <strong>Shelf highlight:</strong> {featuredBook.title || 'Untitled book'} —{' '}
              {formatCondition(featuredBook.condition, conditions)} · {formatPrice(featuredBook.price)}
            </aside>
          )}

          <div className="book-grid">
            {books.map((book) => (
              <BookCard key={String(book.id)} book={book} conditions={conditions} />
            ))}
          </div>

          {nextCursor && (
            <div className="pagination-row">
              <button type="button" className="btn" onClick={handleShowMore} disabled={loadingMore}>
                {loadingMore ? 'Loading more…' : 'Show more books'}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
