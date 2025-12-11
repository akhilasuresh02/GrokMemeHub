import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-500 text-white p-4 shadow-lg">
      {/* Desktop + Mobile container */}
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide hover:text-yellow-300"
        >
          GrokMemeHub 🔥
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-lg font-medium">

          <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link to="/search" className="hover:text-yellow-300 transition">Search</Link>

          {user && (
            <Link to="/my" className="hover:text-yellow-300 transition">
              My Memes
            </Link>
          )}

          {user && (
            <Link to="/upload" className="hover:text-yellow-300 transition">
              Upload
            </Link>
          )}

          {!user && (
            <Link to="/login" className="hover:text-yellow-300 transition">
              Login
            </Link>
          )}

          {!user && (
            <Link to="/register" className="hover:text-yellow-300 transition">
              Register
            </Link>
          )}

          {user && (
            <button
              onClick={logout}
              className="hover:text-red-300 transition"
            >
              Logout
            </button>
          )}

          {/* Dark mode */}
          <button
            onClick={toggleDark}
            className="px-3 py-1 rounded bg-black/30 hover:bg-black/50"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-lg font-medium bg-indigo-700 p-4 rounded-lg shadow-lg">

          <Link
            to="/"
            className="hover:text-yellow-300"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/search"
            className="hover:text-yellow-300"
            onClick={() => setMenuOpen(false)}
          >
            Search
          </Link>

          {user && (
            <Link
              to="/my"
              className="hover:text-yellow-300"
              onClick={() => setMenuOpen(false)}
            >
              My Memes
            </Link>
          )}

          {user && (
            <Link
              to="/upload"
              className="hover:text-yellow-300"
              onClick={() => setMenuOpen(false)}
            >
              Upload
            </Link>
          )}

          {!user && (
            <Link
              to="/login"
              className="hover:text-yellow-300"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
          )}

          {!user && (
            <Link
              to="/register"
              className="hover:text-yellow-300"
              onClick={() => setMenuOpen(false)}
            >
              Register
            </Link>
          )}
          {user && (
  <Link to="/reactions" className="hover:text-yellow-300 transition">
    My Reactions
  </Link>
)}


          {user && (
            <button
              onClick={() => {
                logout();
                setMenuOpen(false);
              }}
              className="hover:text-red-300 text-left"
            >
              Logout
            </button>
          )}

          {/* Mobile dark mode */}
          <button
            onClick={toggleDark}
            className="px-3 py-1 rounded bg-black/30 hover:bg-black/50"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      )}
    </nav>
  );
}
