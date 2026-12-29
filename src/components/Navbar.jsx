import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Overview", icon: "⌂", end: true },
  { to: "/deposit", label: "Add money", icon: "＋" },
  { to: "/withdraw", label: "Withdraw", icon: "↗" },
  { to: "/transactions", label: "Activity", icon: "↔" },
];

function Navbar() {
  return (
    <aside className="sidebar">
      <NavLink className="brand" to="/" aria-label="Northstar home">
        <span className="brand-mark" aria-hidden="true">N</span>
        <span className="brand-name">Northstar</span>
      </NavLink>
      <p className="sidebar-label">Your account</p>
      <nav className="nav-links" aria-label="Main navigation">
        {links.map(({ to, label, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            <span className="nav-icon" aria-hidden="true">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-note">
        <strong>Personal account</strong>
        A simple place to keep an eye on your money.
      </div>
    </aside>
  );
}
export default Navbar;
