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
              <li>
                <button
                  type="button"
                  className="hours-btn"
                  popoverTarget="shop-hours-popover"
                >
                  Shop Hours
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div id="shop-hours-popover" popover="auto" className="hours-popover">
          <h2>Shop Hours — Ähtäri</h2>
          <ul>
            <li>Mon–Fri: 10:00 – 17:30</li>
            <li>Saturday: 10:00 – 14:00</li>
            <li>Sunday: Closed</li>
          </ul>
          <p>Ostolantie 12, 63700 Ähtäri</p>
        </div>
      </header>
    </>
  );
}
