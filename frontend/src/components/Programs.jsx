import React from 'react';

const programs = [
  { title: 'Primary School', desc: 'Grades 1–5: Building strong foundations in literacy and numeracy.', icon: '📚' },
  { title: 'Middle School', desc: 'Grades 6–8: Developing critical thinking and creativity.', icon: '🔬' },
  { title: 'High School', desc: 'Grades 9–12: Preparing students for college and careers.', icon: '🎓' },
];

export default function Programs() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-center text-primary mb-10">Our Programs</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {programs.map((p) => (
          <div key={p.title} className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg transition">
            <div className="text-5xl mb-4">{p.icon}</div>
            <h3 className="text-xl font-semibold text-primary mb-2">{p.title}</h3>
            <p className="text-gray-600">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
