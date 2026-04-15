import React from 'react';

const reasons = [
  { icon: '🏆', title: 'Award-Winning Faculty', desc: 'Experienced and passionate educators.' },
  { icon: '💻', title: 'Modern Facilities', desc: 'State-of-the-art labs and classrooms.' },
  { icon: '🌍', title: 'Holistic Development', desc: 'Sports, arts, and extracurriculars.' },
  { icon: '🤝', title: 'Community Focus', desc: 'Strong parent and community involvement.' },
];

export default function WhyChoose() {
  return (
    <section className="py-16 px-6 bg-white">
      <h2 className="text-3xl font-bold text-center text-primary mb-10">Why Choose Us</h2>
      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {reasons.map((r) => (
          <div key={r.title} className="text-center p-6 border rounded-xl hover:border-primary transition">
            <div className="text-4xl mb-3">{r.icon}</div>
            <h3 className="font-semibold text-lg mb-1">{r.title}</h3>
            <p className="text-gray-500 text-sm">{r.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
