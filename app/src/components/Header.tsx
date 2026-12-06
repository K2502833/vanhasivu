import { NavLink } from 'react-router';

export default function Header() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <a className="brand-title" href="../index.html">
              Antikvariaatti Vanha Sivu
            </a>
            <p className="brand-tagline">Second-hand books &amp; rare finds · Ähtäri</p>
          </div>

          <nav aria-label="Main">
            <ul className="nav-list">
              <li>
                <a href="../index.html">Home</a>
              </li>
              <li>
                <a href="../about.html">About Us</a>
              </li>
              <li>
                <NavLink to="/" end>
                  Book Catalogue
                </NavLink>
              </li>
              <li>
                <a href="../contact.html">Contact</a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="hours-btn"
            popoverTarget="shop-hours-popover"
          >
            Shop Hours
          </button>
        </div>
      </header>
    </>
  );
}
