import React from 'react';

const posts = [
  { title: 'Annual Science Fair 2024', date: 'Nov 10, 2024', excerpt: 'Students showcased amazing projects at this year\'s science fair.' },
  { title: 'New Sports Complex Opens', date: 'Oct 25, 2024', excerpt: 'Our brand-new sports complex is now open for all students.' },
  { title: 'Scholarship Applications Open', date: 'Oct 5, 2024', excerpt: 'Apply now for merit-based scholarships for the 2025 academic year.' },
];

export default function Blog() {
  return (
    <section className="py-16 px-6 bg-white">
      <h2 className="text-3xl font-bold text-center text-primary mb-10">Latest News</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {posts.map((p) => (
          <div key={p.title} className="border rounded-xl overflow-hidden hover:shadow-lg transition">
            <div className="bg-primary h-32 flex items-center justify-center text-white text-4xl">📰</div>
            <div className="p-5">
              <p className="text-xs text-gray-400 mb-1">{p.date}</p>
              <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-gray-500 text-sm">{p.excerpt}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
