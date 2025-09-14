import React, { useState } from 'react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Gardens', href: '#gallery' },
  { label: 'Tickets', href: '#tickets' },
  { label: 'FAQ', href: '#faq' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-bold text-leaf text-lg">
          <span className="inline-block h-7 w-7 rounded-full bg-leaf"></span>
          Garden Place
        </a>
        <button
          className="md:hidden inline-flex items-center justify-center rounded-lg px-3 py-2 border border-gray-200"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
        <ul className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <li key={l.href}>
              <a className="text-sm hover:text-leaf transition" href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#tickets" className="inline-flex items-center rounded-xl bg-leaf px-4 py-2 text-white text-sm hover:opacity-90">
              Book Now
            </a>
          </li>
        </ul>
      </nav>
      {open && (
        <div className="md:hidden border-t border-gray-100">
          <ul className="px-4 py-3 space-y-2">
            {links.map(l => (
              <li key={l.href}>
                <a className="block rounded-lg px-3 py-2 hover:bg-meadow" href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
            <li>
              <a className="block rounded-lg px-3 py-2 bg-leaf text-white" href="#tickets" onClick={() => setOpen(false)}>Book Now</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
