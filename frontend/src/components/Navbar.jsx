import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/curriculum', label: 'Curriculum' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-primary text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">🏫 BrightFuture School</Link>
        <button className="md:hidden" onClick={() => setOpen(!open)}>☰</button>
        <ul className={`md:flex gap-6 ${open ? 'block' : 'hidden'} md:block`}>
          {links.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-secondary transition">{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
