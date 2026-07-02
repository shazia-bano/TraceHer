"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <div className="text-3xl font-bold">
          <span className="text-pink-600">Trace</span>
          <span className="text-purple-900">Her</span>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">

          <li>
            <Link href="/">Home</Link>
          </li>

          <li>
            <Link href="/features">Features</Link>
          </li>

          <li>
            <Link href="/resources">Resources</Link>
          </li>

          <li>
            <Link href="/about">About</Link>
          </li>

          <li>
            <Link href="/team">Team</Link>
          </li>

          <li>
            <Link href="/contact">Contact</Link>
          </li>

        </ul>

        {/* Button */}
        <button className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-full">
          Download App
        </button>

      </div>
    </nav>
  );
}