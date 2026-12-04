import { Link } from 'react-router';
import { formatCondition, formatPrice } from '../api';
import type { Book } from '../types';

type BookCardProps = {
  book: Book;
  conditions: Record<string, string>;
};

export default function BookCard({ book, conditions }: BookCardProps) {
  const titleText = book.title ? String(book.title) : 'Untitled book';
  const yearText = book.year ? ` (${book.year})` : '';
  const subjectsText =
    Array.isArray(book.subjects) && book.subjects.length > 0
      ? book.subjects.join(', ')
      : 'General';

  return (
    <article className="book-card">
      <h3 className="book-title">
        <Link to={`/item/${encodeURIComponent(String(book.id))}`}>
          {titleText}
          {yearText}
        </Link>
      </h3>
      <p className="book-author">
        Author: {book.author ? book.author : 'Unknown'}
      </p>
      <p className="book-meta">
        {formatCondition(book.condition, conditions)} · {formatPrice(book.price)}
      </p>
      <p className="book-subjects">Subjects: {subjectsText}</p>
      <p className="book-link-row">
        <Link
          className="btn-link"
          to={`/item/${encodeURIComponent(String(book.id))}`}
        >
          View details
        </Link>
      </p>
    </article>
  );
}
