import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logo from '../assets/alpha.png';

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="navbar navbar-expand-md">
      <div className="container">
        <Link className="navbar-brand" to="/" onClick={close}>
          <img src={logo} alt="Mt Zion Ministries"/>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="mainNav"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`} id="mainNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink end className="nav-link" to="/" onClick={close}>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/sermons" onClick={close}>Sermon</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about" onClick={close}>About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/new" onClick={close}>I'm New</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}