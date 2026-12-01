import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { useThemeStore } from "../../store/themeStore";
import Logo from "./Logo";
import { navLinks } from "./navLinks";

const Header = () => {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const openSearch = () => {
    setMenuOpen(false);
    navigate("/discover", { state: { focusSearch: true } });
  };

  const linkClass = ({ isActive }) =>
    `block border-b-2 py-2 text-sm font-medium transition-all hover:text-gold ${
      isActive ? "border-gold text-gold" : "border-transparent text-muted"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Logo />

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-all hover:scale-110 hover:border-gold"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="size-5"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M16.5 16.5 21 21" />
            </svg>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface transition-all hover:rotate-12 hover:border-gold"
          >
            <span aria-hidden="true">{theme === "dark" ? "☀️" : "🌙"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-lg md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="animate-pop border-t border-line px-4 py-3 md:hidden"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={linkClass}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;