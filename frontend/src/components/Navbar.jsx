import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/cars", label: "Our Cars" },
  { to: "/admin/bookings", label: "All Bookings" },
  { to: "/admin/dashboard", label: "Dashboard" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const linkStyle = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? "text-blue-400 font-semibold"
        : "text-gray-300 hover:text-blue-400"
    }`;

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full px-3 lg:px-12 pt-3">
        <nav className="flex items-center justify-between rounded-full border border-white/10 bg-[#030a12]/70 backdrop-blur-lg px-4 py-2 lg:px-6 lg:py-4 shadow-lg">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="text-lg lg:text-2xl font-bold tracking-tight"
          >
            <span className="text-white">Rent</span>
            <span className="text-blue-500">MyRide.</span>
          </NavLink>

          {/* Laptop links */}
          <div className="hidden lg:flex items-center gap-7 text-sm">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkStyle}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full text-xl text-white active:scale-90 transition"
          >
            {open ? "✕" : "☰"}
          </button>
        </nav>

        {/* Mobile dropdown */}
        {open && (
          <div className="lg:hidden mt-2 flex flex-col rounded-2xl border border-white/10 bg-[#030a12]/95 backdrop-blur-lg p-3 shadow-lg">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={(state) => `px-3 py-3 ${linkStyle(state)}`}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      {/* Space below the navbar on every page except Home */}
      {pathname !== "/" && <div className="h-20 lg:h-28 bg-[#030a12]" />}
    </>
  );
}

export default Navbar;