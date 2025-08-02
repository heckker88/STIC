"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between relative z-50">
      {/* Left: Logo */}
      <Link href="/" className="flex items-center gap-3">
        <Image
          src="/logo.png"
          alt="STIC Logo"
          width={64}
          height={64}
          className="rounded"
        />
        <span className="text-2xl font-bold">STIC</span>
      </Link>

      {/* Desktop*/}
      <div className="hidden md:flex gap-8 text-lg nav-links">
        {[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
          { href: "/contact", label: "Contact Us" },
          { href: "/events", label: "Events" },
          { href: "/team", label: "Meet Our Team" },
          { href: "/hall-of-fame", label: "Hall of Fame" },
        ].map(({ href, label }) => (
          <div key={href} className="relative group px-2">
            <Link href={href} className="nav-glow">
              <span>{label}</span>
            </Link>
          </div>
        ))}
      </div>

      {/*Login*/}
      <div className="flex items-center gap-4">
        <Link
          href="/login"
          className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition hidden md:inline"
        >
          Login
        </Link>

        {/* Mobile*/}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-black flex flex-col items-center gap-4 py-4 md:hidden shadow-lg border-t border-gray-800">
          <Link href="/" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link href="/about" onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>
            Contact Us
          </Link>
          <Link href="/events" onClick={() => setIsOpen(false)}>
            Events
          </Link>
          <Link href="/team" onClick={() => setIsOpen(false)}>
            Meet Our Team
          </Link>
          <Link href="/hall-of-fame" onClick={() => setIsOpen(false)}>
            Hall of Fame
          </Link>
          <Link
            href="/login"
            className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition"
            onClick={() => setIsOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
