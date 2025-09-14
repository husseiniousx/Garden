import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100">
      <div className="mx-auto max-w-6xl px-4 py-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 font-bold text-leaf">
            <span className="inline-block h-6 w-6 rounded-full bg-leaf"></span>
            Garden Place
          </div>
          <p className="mt-2 text-sm text-gray-600">123 Greenway Rd, Your City</p>
        </div>
        <nav className="text-sm text-gray-600 flex gap-4">
          <a href="#about" className="hover:text-leaf">About</a>
          <a href="#gallery" className="hover:text-leaf">Gardens</a>
          <a href="#tickets" className="hover:text-leaf">Tickets</a>
          <a href="#faq" className="hover:text-leaf">FAQ</a>
        </nav>
        <p className="text-sm text-gray-500">© {new Date().getFullYear()} Garden Place</p>
      </div>
    </footer>
  );
}
