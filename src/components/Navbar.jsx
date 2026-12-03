import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import { selectCurrentUser, signOut } from "../redux/usersSlice";
import { clearToken } from "../utils/session";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const user = useSelector(selectCurrentUser);
  const dispatch = useDispatch();
  const closeMenu = () => setOpen(false);

  const links = user
    ? [
        { to: "/", label: "Users" },
        { to: "/sp-contact", label: "Contact" },
      ]
    : [
        { to: "/login", label: "Sign in" },
        { to: "/register", label: "Create account" },
      ];

  return (
    <nav className="navbar navbar-expand-md app-navbar py-3" data-bs-theme="dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" onClick={closeMenu}>
          User Management
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="mainNavigation"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${open ? "show" : ""}`} id="mainNavigation">
          <ul className="navbar-nav me-auto ms-md-3">
            {links.map((link) => (
              <li className="nav-item" key={link.to}>
                <NavLink className="nav-link" to={link.to} onClick={closeMenu} end>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          {user && (
            <div className="d-flex align-items-center gap-3 mt-3 mt-md-0">
              <span className="navbar-text text-break">
                {user.firstname} {user.lastname}
              </span>
              <button
                type="button"
                className="btn btn-sm btn-outline-light fw-semibold"
                onClick={() => {
                  closeMenu();
                  clearToken();
                  dispatch(signOut());
                }}
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
