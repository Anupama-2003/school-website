import React, { useState } from 'react';
import { submitContact } from '../services/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitContact(form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="py-16 px-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold text-primary text-center mb-4">Contact Us</h1>
      <p className="text-center text-gray-500 mb-10">We'd love to hear from you.</p>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-xl p-8 max-w-lg mx-auto space-y-4">
        {[
          { name: 'name', placeholder: 'Your Name', type: 'text' },
          { name: 'email', placeholder: 'Your Email', type: 'email' },
        ].map((f) => (
          <input key={f.name} name={f.name} type={f.type} value={form[f.name]} onChange={handleChange}
            placeholder={f.placeholder} required
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
        ))}
        <textarea name="message" value={form.message} onChange={handleChange}
          placeholder="Your Message" rows={4} required
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
        <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-800 transition">
          Send Message
        </button>
        {status === 'success' && <p className="text-green-600 text-sm">Message sent successfully!</p>}
        {status === 'error' && <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>}
      </form>
    </div>
  );
}
