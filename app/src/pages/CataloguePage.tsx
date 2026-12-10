import { skipToken, useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { use, useEffect, useState } from 'react';
import { ApiError, formatCondition, formatPrice, getBooksPage, getConditionWords } from '../api';
import BookCard from '../components/BookCard';
import { DEFAULT_CONDITIONS } from '../config';
import { CustomerContext } from '../CustomerContext';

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
  const [searchInput, setSearchInput] = useState(initial.q);
  const [appliedQuery, setAppliedQuery] = useState(initial.q);
  const [sort, setSort] = useState(initial.sort);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ q: appliedQuery, sort })); } catch {}
  }, [appliedQuery, sort]);

  const conditionsQuery = useQuery({
    queryKey: ['customer', customer],
    queryFn: customer !== null ? ({ signal }) => getConditionWords(customer, signal) : skipToken,
  });

  const booksQuery = useInfiniteQuery({
    queryKey: ['books', customer, 'list', { q: appliedQuery, sort }],
    queryFn: customer !== null
      ? ({ pageParam, signal }) => getBooksPage(customer, { q: appliedQuery, sort, cursor: pageParam, limit: 20, signal })
      : skipToken,
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.next ?? undefined,
  });

  const conditions = conditionsQuery.data ?? DEFAULT_CONDITIONS;
  const books = booksQuery.data?.pages.flatMap((page) => page.items) ?? [];
  const total = booksQuery.data?.pages[booksQuery.data.pages.length - 1]?.total ?? books.length;
  const featuredBook = books[0] ?? null;

  function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAppliedQuery(searchInput.trim());
  }

  function handleReset() {
    setSearchInput('');
    setAppliedQuery('');
    setSort('');
  }

  function getErrorText(error: unknown): string {
    if (error instanceof ApiError) {
      return error.status === 429
        ? 'The catalogue server is very busy right now (HTTP 429). Please try again shortly.'
        : `Could not load the book catalogue (HTTP ${error.status}).`;
    }
    return error instanceof Error ? error.message : 'Could not load the book catalogue.';
  }

  return (
    <section aria-labelledby="catalogue-heading">
      <h1 id="catalogue-heading">Book Catalogue</h1>
      <p className="lead">Browse second-hand books available at Antikvariaatti Vanha Sivu in Ähtäri.</p>

      <form className="controls-bar" onSubmit={handleSearchSubmit}>
        <div className="control-group">
          <label htmlFor="book-search">Search books</label>
          <input id="book-search" type="search" placeholder="Title, author, or subject…" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} />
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
          {(appliedQuery !== '' || sort !== '') && <button type="button" className="btn btn-secondary" onClick={handleReset}>Clear</button>}
        </div>
      </form>

      {booksQuery.isPending && (
        <p className="status-box" role="status" aria-live="polite">
          Loading books from catalogue{booksQuery.failureCount > 0 ? ` — retrying (${booksQuery.failureCount}/3)…` : '…'}
        </p>
      )}

      {booksQuery.isError && (
        <div className="status-box is-error" role="alert">
          <p>{getErrorText(booksQuery.error)}</p>
          <button type="button" className="btn" onClick={() => void booksQuery.refetch()}>Try again</button>
        </div>
      )}

      {booksQuery.isSuccess && books.length === 0 && (
        <div className="status-box is-empty" role="status">
          <p>No books matched your search{appliedQuery ? ` for “${appliedQuery}”` : ''}.</p>
          {(appliedQuery !== '' || sort !== '') && <button type="button" className="btn" onClick={handleReset}>Reset search and filters</button>}
        </div>
      )}

      {booksQuery.isSuccess && books.length > 0 && (
        <>
          <p className="results-summary" role="status" aria-live="polite">Showing {books.length} of {total} books</p>
          {featuredBook && (
            <aside className="featured-banner" aria-label="Shelf highlight">
              <strong>Shelf highlight:</strong> {featuredBook.title || 'Untitled book'} — {formatCondition(featuredBook.condition, conditions)} · {formatPrice(featuredBook.price)}
            </aside>
          )}
          <div className="book-grid">
            {books.map((book) => <BookCard key={String(book.id)} book={book} conditions={conditions} />)}
          </div>
          {booksQuery.hasNextPage && (
            <div className="pagination-row">
              <button type="button" className="btn" onClick={() => void booksQuery.fetchNextPage()} disabled={booksQuery.isFetchingNextPage}>
                {booksQuery.isFetchingNextPage ? 'Loading more…' : 'Show more books'}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
