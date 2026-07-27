import React from "react";
import { Link } from "react-router-dom";
import {
  Github,
  Instagram,
  Send,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[var(--header-bg)] border-t border-[var(--border-color)] transition-colors duration-300">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">

        <div className="grid md:grid-cols-4 gap-12">

          {/* BRAND */}

          <div>

            <h2 className="text-3xl font-black text-emerald-400 mb-5">
              Emerald
            </h2>

            <p className="text-[var(--text-secondary)] leading-7 max-w-xs">
              Learn modern technologies from professional instructors.
              Build your future with Emerald.
            </p>

          </div>


          {/* NAVIGATION */}

          <div>

            <h3 className="font-bold text-[var(--text-primary)] mb-6">
              Navigation
            </h3>

            <div className="flex flex-col gap-4">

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

            </div>

          </div>


          {/* CATEGORIES */}

          <div>

            <h3 className="font-bold text-[var(--text-primary)] mb-6">
              Categories
            </h3>

            <div className="flex flex-col gap-4">

              <span className="text-[var(--text-secondary)]">
                Frontend
              </span>

              <span className="text-[var(--text-secondary)]">
                Backend
              </span>

              <span className="text-[var(--text-secondary)]">
                Mobile
              </span>

              <span className="text-[var(--text-secondary)]">
                UI / UX
              </span>

            </div>

          </div>


          {/* SOCIAL */}

          <div>

            <h3 className="font-bold text-[var(--text-primary)] mb-6">
              Follow Us
            </h3>

            <div className="flex gap-4">

              <a
                href="#"
                className="w-14 h-14 rounded-full bg-[var(--button-bg)] flex items-center justify-center hover:bg-emerald-500 transition"
              >
                <Github size={22} />
              </a>

              <a
                href="#"
                className="w-14 h-14 rounded-full bg-[var(--button-bg)] flex items-center justify-center hover:bg-emerald-500 transition"
              >
                <Instagram size={22} />
              </a>

              <a
                href="#"
                className="w-14 h-14 rounded-full bg-[var(--button-bg)] flex items-center justify-center hover:bg-emerald-500 transition"
              >
                <Send size={22} />
              </a>

            </div>

          </div>

        </div>

      </div>


      <div className="border-t border-[var(--border-color)]">

        <p className="text-center text-[var(--text-secondary)] py-6">
          © 2026 Emerald. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;