"use client";

import { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-gray-900"
        >
          MyBlog
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center space-x-8 md:flex">
          <li>
            <Link
              href="/"
              className="text-gray-600 transition hover:text-gray-900"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="text-gray-600 transition hover:text-gray-900"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/blog"
              className="text-gray-600 transition hover:text-gray-900"
            >
              Blogs
            </Link>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          aria-label="Toggle Menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t bg-white md:hidden">
          <ul className="flex flex-col space-y-2 px-4 py-4">
            <li>
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-2 text-gray-700 hover:bg-gray-100"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-2 text-gray-700 hover:bg-gray-100"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-2 text-gray-700 hover:bg-gray-100"
              >
                Blogs
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
