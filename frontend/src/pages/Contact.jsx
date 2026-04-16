import React, { useState } from 'react';
import ContactForm from '../components/ContactForm';
import FAQAccordion from '../components/FAQAccordion';

const INFO_CARDS = [
  {
    icon: '📍',
    title: 'Visit Us',
    lines: ['123 School Lane, Westlands', 'Nairobi, Kenya'],
    action: { label: 'Get Directions', href: 'https://maps.google.com' },
  },
  {
    icon: '📞',
    title: 'Call Us',
    lines: ['+1 234 567 8900', '+1 234 567 8901'],
    action: { label: 'Call Now', href: 'tel:+12345678900' },
  },
  {
    icon: '✉️',
    title: 'Email Us',
    lines: ['info@aionpixel.edu', 'admissions@aionpixel.edu'],
    action: { label: 'Send Email', href: 'mailto:info@aionpixel.edu' },
  },
  {
    icon: '🕐',
    title: 'Office Hours',
    lines: ['Mon – Fri: 7:30am – 5:00pm', 'Sat: 8:00am – 12:00pm'],
    action: null,
  },
];

const CONTACT_FAQS = [
  { q: 'How long does it take to get a response?', a: 'We typically respond to all enquiries within 1–2 business days. For urgent matters, please call us directly.' },
  { q: 'Who should I contact for admissions enquiries?', a: 'For admissions, email admissions@aionpixel.edu or use the Admissions page to submit a formal application.' },
  { q: 'Can I schedule a school visit?', a: 'Yes! Contact us via the form or call our office to schedule a guided tour of the school.' },
  { q: 'How do I reach a specific teacher?', a: 'Please contact the main office and we will connect you with the relevant teacher or department.' },
];

const SOCIAL = [
  { icon: '𝕏', label: 'Twitter', href: '#', color: 'hover:bg-sky-500' },
  { icon: 'f', label: 'Facebook', href: '#', color: 'hover:bg-blue-600' },
  { icon: 'in', label: 'LinkedIn', href: '#', color: 'hover:bg-blue-700' },
  { icon: '▶', label: 'YouTube', href: '#', color: 'hover:bg-red-600' },
];

export default function Contact() {
  const [activeTab, setActiveTab] = useState('form');

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <div className="bg-gradient-to-r from-primary to-blue-800 text-white py-16 px-6 text-center">
        <span className="text-sm font-semibold bg-white/10 border border-white/20 px-4 py-1 rounded-full">
          💬 Get In Touch
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-3">Contact Aionpixel School</h1>
        <p className="text-blue-200 max-w-xl mx-auto text-lg">
          Have a question, feedback, or want to schedule a visit? We'd love to hear from you.
        </p>
      </div>

      {/* Info Cards */}
      <section className="max-w-6xl mx-auto px-6 -mt-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INFO_CARDS.map((card) => (
            <div key={card.title} className="bg-white rounded-2xl shadow-md p-5 text-center hover:shadow-lg transition">
              <div className="text-4xl mb-3">{card.icon}</div>
              <h3 className="font-bold text-primary text-sm mb-2">{card.title}</h3>
              {card.lines.map((l) => <p key={l} className="text-gray-500 text-xs">{l}</p>)}
              {card.action && (
                <a href={card.action.href} target="_blank" rel="noreferrer"
                  className="inline-block mt-3 text-xs font-semibold text-primary hover:underline">
                  {card.action.label} →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Tabs: Form / Map */}
      <section className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex gap-2 mb-8 border-b border-gray-200">
          {[{ key: 'form', label: '📨 Send a Message' }, { key: 'map', label: '🗺 Find Us' }].map((t) => (
            <button key={t.key} onClick={() => setActiveTab(t.key)}
              className={`px-6 py-3 text-sm font-semibold border-b-2 transition -mb-px ${activeTab === t.key ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>
              {t.label}
            </button>
          ))}
        </div>

        {activeTab === 'form' ? (
          <div className="grid md:grid-cols-3 gap-10 items-start">
            {/* Form — 2 cols */}
            <div className="md:col-span-2">
              <ContactForm />
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Quick contact */}
              <div className="bg-primary text-white rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-4">Quick Contact</h3>
                <div className="space-y-3 text-sm">
                  <a href="tel:+12345678900" className="flex items-center gap-3 hover:text-secondary transition">
                    <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">📞</span>
                    +1 234 567 8900
                  </a>
                  <a href="mailto:info@aionpixel.edu" className="flex items-center gap-3 hover:text-secondary transition">
                    <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">✉️</span>
                    info@aionpixel.edu
                  </a>
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">📍</span>
                    123 School Lane, Nairobi
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="bg-white rounded-2xl shadow p-6">
                <h3 className="font-bold text-primary mb-4">Follow Us</h3>
                <div className="grid grid-cols-2 gap-3">
                  {SOCIAL.map((s) => (
                    <a key={s.label} href={s.href}
                      className={`flex items-center gap-2 border border-gray-100 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition ${s.color} hover:text-white hover:border-transparent`}>
                      <span className="font-bold">{s.icon}</span> {s.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Response time */}
              <div className="bg-green-50 border border-green-200 rounded-2xl p-5 text-center">
                <div className="text-3xl mb-2">⚡</div>
                <p className="font-semibold text-green-700 text-sm">Average Response Time</p>
                <p className="text-2xl font-extrabold text-green-600 mt-1">Under 24hrs</p>
                <p className="text-xs text-green-500 mt-1">During business days</p>
              </div>
            </aside>
          </div>
        ) : (
          <div className="rounded-3xl overflow-hidden shadow-lg h-96 bg-gray-200">
            <iframe
              title="School Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8176!2d36.8219!3d-1.2921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTcnMzEuNiJTIDM2wrA0OScxOC44IkU!5e0!3m2!1sen!2ske!4v1234567890"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </section>

      {/* FAQ */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-sm font-semibold text-secondary uppercase tracking-widest">FAQs</span>
            <h2 className="text-3xl font-bold text-primary mt-2">Common Questions</h2>
          </div>
          <FAQAccordion faqs={CONTACT_FAQS} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 px-6 bg-gradient-to-r from-primary to-blue-800 text-white text-center">
        <h2 className="text-3xl font-extrabold mb-3">Ready to Join Our School Family?</h2>
        <p className="text-blue-200 mb-8 max-w-lg mx-auto">
          Start your child's journey at Aionpixel School today.
        </p>
        <a href="/admissions"
          className="bg-secondary hover:bg-yellow-500 text-white font-semibold px-10 py-3 rounded-full transition shadow-lg inline-block">
          Apply for Admission →
        </a>
      </section>
    </div>
  );
}
