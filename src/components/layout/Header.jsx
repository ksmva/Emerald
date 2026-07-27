import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Moon,
  Sun,
} from "lucide-react";

import { useAppThemeContext } from "../../contexts/ThemeContext";

function Header() {
  const {
    theme,
    toggleTheme,
  } = useAppThemeContext();

  return (
    <header className="sticky top-0 z-50 bg-[var(--header-bg)] border-b border-[var(--border-color)] transition-colors duration-300">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="h-24 flex items-center justify-between gap-8">

          {/* LOGO */}
          <Link
            to="/"
            className="text-3xl font-black text-emerald-400"
          >
            Emerald
          </Link>


          {/* NAVIGATION */}
          <nav className="hidden md:flex items-center gap-10">

            <Link
              to="/"
              className="text-[var(--text-secondary)] hover:text-emerald-400 transition"
            >
              Home
            </Link>

            <Link
              to="/courses"
              className="text-[var(--text-secondary)] hover:text-emerald-400 transition"
            >
              Courses
            </Link>

            <Link
              to="/about"
              className="text-[var(--text-secondary)] hover:text-emerald-400 transition"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="text-[var(--text-secondary)] hover:text-emerald-400 transition"
            >
              Contact
            </Link>

          </nav>


          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">

            {/* SEARCH */}
            <div className="hidden lg:flex items-center gap-3 px-5 py-3 rounded-full bg-[var(--input-bg)] border border-[var(--border-color)]">

              <Search
                size={19}
                className="text-gray-500"
              />

              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent outline-none text-[var(--text-primary)] w-32 placeholder:text-gray-500"
              />

            </div>


            {/* THEME BUTTON */}
            <button
              onClick={toggleTheme}
              className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--button-bg)] text-[var(--text-primary)] hover:text-emerald-400 transition"
            >

              {theme === "dark" ? (
                <Sun size={21} />
              ) : (
                <Moon size={21} />
              )}

            </button>


            {/* LOGIN */}
            <button className="hidden sm:block px-6 py-3 rounded-full border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white transition">
              Login
            </button>


            {/* SIGN UP */}
            <button className="hidden sm:block px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 transition font-semibold shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              Sign Up
            </button>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Header;