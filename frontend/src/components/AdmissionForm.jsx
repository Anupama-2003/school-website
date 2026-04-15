import React, { useState } from 'react';
import { submitAdmission } from '../services/api';

export default function AdmissionForm() {
  const [form, setForm] = useState({ studentName: '', parentName: '', phone: '', class: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitAdmission(form);
      setStatus('success');
      setForm({ studentName: '', parentName: '', phone: '', class: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow rounded-xl p-8 max-w-lg mx-auto space-y-4">
      <h2 className="text-2xl font-bold text-primary">Admission Application</h2>
      {[
        { name: 'studentName', placeholder: 'Student Name' },
        { name: 'parentName', placeholder: 'Parent Name' },
        { name: 'phone', placeholder: 'Phone Number' },
        { name: 'class', placeholder: 'Class Applying For' },
      ].map((f) => (
        <input key={f.name} name={f.name} value={form[f.name]} onChange={handleChange}
          placeholder={f.placeholder} required
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
      ))}
      <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-800 transition">
        Submit Application
      </button>
      {status === 'success' && <p className="text-green-600 text-sm">Application submitted successfully!</p>}
      {status === 'error' && <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>}
    </form>
  );
}
