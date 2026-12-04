import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section className="status-box is-empty" aria-labelledby="not-found-heading">
      <h1 id="not-found-heading">Page not found</h1>
      <p>The catalogue view you opened does not exist.</p>
      <p>
        <Link className="btn-link" to="/">
          Return to Book Catalogue
        </Link>
      </p>
    </section>
  );
}
