import React from 'react';

const resources = [
  { icon: '📅', title: 'Academic Calendar', desc: 'View important dates, holidays, and exam schedules for the year.' },
  { icon: '📊', title: 'Progress Reports', desc: 'Access your child\'s grades and performance reports online.' },
  { icon: '📢', title: 'Announcements', desc: 'Stay updated with the latest school news and notices.' },
  { icon: '🤝', title: 'Parent-Teacher Meetings', desc: 'Schedule and manage meetings with your child\'s teachers.' },
  { icon: '💳', title: 'Fee Payments', desc: 'Pay school fees securely through our online portal.' },
  { icon: '🚌', title: 'Transport Info', desc: 'Check bus routes, timings, and transport updates.' },
];

export default function Parents() {
  return (
    <div className="max-w-6xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-primary mb-4 text-center">Parents Portal</h1>
      <p className="text-center text-gray-500 mb-12">Everything you need to stay connected with your child's education.</p>
      <div className="grid md:grid-cols-3 gap-8">
        {resources.map((r) => (
          <div key={r.title} className="bg-white border rounded-xl p-6 hover:shadow-lg transition text-center">
            <div className="text-5xl mb-4">{r.icon}</div>
            <h3 className="text-lg font-semibold text-primary mb-2">{r.title}</h3>
            <p className="text-gray-500 text-sm">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
