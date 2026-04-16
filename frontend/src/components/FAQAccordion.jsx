import React, { useState } from 'react';

const defaultFaqs = [
  { q: 'What are the admission requirements?', a: 'Students must submit an application form, previous academic records, and pass an entrance assessment.' },
  { q: 'What is the academic calendar?', a: 'Our academic year runs from September to June, with breaks in December and March.' },
  { q: 'Do you offer scholarships?', a: 'Yes, we offer merit-based and need-based scholarships. Apply through the Admissions page.' },
  { q: 'What extracurricular activities are available?', a: 'We offer sports, music, drama, robotics, debate club, and many more activities.' },
  { q: 'Is transportation available?', a: 'Yes, we provide bus services covering major areas of the city.' },
];

export default function FAQAccordion({ faqs = defaultFaqs }) {
  const [open, setOpen] = useState(null);

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {faqs.map((faq, i) => (
        <div key={i} className="border rounded-xl overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex justify-between items-center px-6 py-4 text-left font-medium text-gray-800 hover:bg-gray-50 transition"
          >
            {faq.q}
            <span className="text-primary text-xl">{open === i ? '−' : '+'}</span>
          </button>
          {open === i && (
            <div className="px-6 py-4 text-gray-600 text-sm bg-gray-50 border-t">{faq.a}</div>
          )}
        </div>
      ))}
    </div>
  );
}
