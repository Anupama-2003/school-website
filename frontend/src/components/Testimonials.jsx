import React from 'react';

const testimonials = [
  { name: 'Sarah M.', role: 'Parent', text: 'BrightFuture transformed my child\'s love for learning. Highly recommended!' },
  { name: 'James K.', role: 'Alumni', text: 'The teachers here genuinely care about every student\'s success.' },
  { name: 'Priya R.', role: 'Parent', text: 'Excellent curriculum and a safe, nurturing environment.' },
];

export default function Testimonials() {
  return (
    <section className="py-16 px-6 bg-blue-50">
      <h2 className="text-3xl font-bold text-center text-primary mb-10">What People Say</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((t) => (
          <div key={t.name} className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-600 italic mb-4">"{t.text}"</p>
            <p className="font-semibold text-primary">{t.name}</p>
            <p className="text-sm text-gray-400">{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
