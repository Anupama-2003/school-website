import React from 'react';

export default function Card({ icon, title, desc, className = '' }) {
  return (
    <div className={`bg-white rounded-xl shadow p-6 text-center hover:shadow-lg transition ${className}`}>
      {icon && <div className="text-5xl mb-4">{icon}</div>}
      <h3 className="text-xl font-semibold text-primary mb-2">{title}</h3>
      {desc && <p className="text-gray-500 text-sm">{desc}</p>}
    </div>
  );
}
