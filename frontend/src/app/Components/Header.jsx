"use client";

import Link from "next/link";
import Image from "next/image";
import logo from "../../../public/logo.png";

export default function Header() {
  return (
    <header className="bg-black text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-10 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image src={logo} alt="Logo" width={40} height={40} />
          <h1 className="text-xl font-semibold">Job Portal</h1>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-10">
          <Link href="/" className="hover:text-cyan-400 transition">
            Home
          </Link>

          <Link
            href="/jobs"
            className="text-gray-400 hover:text-cyan-400 transition"
          >
            Jobs
          </Link>

          <Link
            href="/about"
            className="text-gray-400 hover:text-cyan-400 transition"
          >
            About Us
          </Link>

          <Link
            href="/contact"
            className="text-gray-400 hover:text-cyan-400 transition"
          >
            Contact Us
          </Link>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="hover:text-cyan-400 transition"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="bg-teal-500 hover:bg-teal-600 px-6 py-2 rounded-lg font-medium transition"
          >
            Register
          </Link>
        </div>

      </div>
    </header>
  );
}