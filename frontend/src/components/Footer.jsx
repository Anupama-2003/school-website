import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img src="/logo (2).png" alt="Aionpixel School Logo" className="w-10 h-10 rounded-full object-cover shadow" />
            <h3 className="text-xl font-bold">Aionpixel School</h3>
          </div>
          <p className="text-sm text-blue-200">Empowering students to reach their full potential since 1995.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-1 text-sm text-blue-200">
            {['/', '/about', '/admissions', '/curriculum', '/contact'].map((path, i) => (
              <li key={path}><Link to={path} className="hover:text-white transition">{['Home','About','Admissions','Curriculum','Contact'][i]}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-sm text-blue-200">📍 BCG Tower, Kakand, Ernakulam</p>
          <p className="text-sm text-blue-200">📞 +91 8943935013</p>
          <p className="text-sm text-blue-200">✉️ info@aionpixel.edu</p>
        </div>
      </div>
      <p className="text-center text-blue-300 text-xs mt-8">© 2024 Aionpixel School. All rights reserved.</p>
    </footer>
  );
}
