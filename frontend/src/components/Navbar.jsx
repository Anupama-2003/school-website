import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/curriculum', label: 'Curriculum' },
  { to: '/blog', label: 'Blog' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/parents', label: 'Parents' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-primary text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 pl-2">
          <img src="/logo (2).png" alt="Aionpixel School Logo" className="w-10 h-10 rounded-full object-cover shadow" />
          <span className="text-2xl font-bold tracking-wide">Aionpixel School</span>
        </Link>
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
