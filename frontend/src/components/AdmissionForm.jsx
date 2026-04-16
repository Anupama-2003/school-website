import React, { useState } from 'react';
import { submitAdmission } from '../services/admissionService';

const classes = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5',
  'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

const initialForm = { studentName: '', parentName: '', email: '', phone: '', class: '', location: '' };

export default function AdmissionForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.studentName.trim()) e.studentName = 'Student name is required';
    if (!form.parentName.trim()) e.parentName = 'Parent name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^\+?[\d\s\-]{7,15}$/.test(form.phone)) e.phone = 'Enter a valid phone number';
    if (!form.class) e.class = 'Please select a class';
    if (!form.location.trim()) e.location = 'Location is required';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e_ = validate();
    if (Object.keys(e_).length) return setErrors(e_);
    setLoading(true);
    setServerError('');
    try {
      await submitAdmission(form);
      setSubmitted(true);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl shadow-lg p-12 max-w-lg mx-auto text-center">
        <div className="text-7xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold text-primary mb-2">Application Submitted!</h3>
        <p className="text-gray-500 mb-2">Thank you, <strong>{form.parentName}</strong>.</p>
        <p className="text-gray-500 mb-6">A confirmation email has been sent. Our team will contact you within <strong>3–5 business days</strong>.</p>
        <div className="bg-blue-50 rounded-xl p-4 text-left text-sm text-gray-600 space-y-1 mb-6">
          <p><span className="font-semibold">Student:</span> {form.studentName}</p>
          <p><span className="font-semibold">Class:</span> {form.class}</p>
          <p><span className="font-semibold">Phone:</span> {form.phone}</p>
          <p><span className="font-semibold">Location:</span> {form.location}</p>
          <p><span className="font-semibold">Status:</span> <span className="text-yellow-600 font-semibold">Pending Review</span></p>
        </div>
        <button onClick={() => { setSubmitted(false); setForm(initialForm); }}
          className="text-primary font-semibold hover:underline text-sm">
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-lg p-8 md:p-10 max-w-2xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-primary">Admission Application</h2>
        <p className="text-gray-400 text-sm mt-1">Fill in the details below. All fields are required.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Student Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
          <input name="studentName" value={form.studentName} onChange={handleChange}
            placeholder="e.g. John Doe"
            className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${errors.studentName ? 'border-red-400' : 'border-gray-200'}`} />
          {errors.studentName && <p className="text-red-500 text-xs mt-1">{errors.studentName}</p>}
        </div>

        {/* Parent Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Parent / Guardian Name</label>
          <input name="parentName" value={form.parentName} onChange={handleChange}
            placeholder="e.g. Jane Doe"
            className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${errors.parentName ? 'border-red-400' : 'border-gray-200'}`} />
          {errors.parentName && <p className="text-red-500 text-xs mt-1">{errors.parentName}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <input name="email" type="email" value={form.email} onChange={handleChange}
            placeholder="e.g. parent@email.com"
            className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${errors.email ? 'border-red-400' : 'border-gray-200'}`} />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input name="phone" value={form.phone} onChange={handleChange}
            placeholder="e.g. +1 234 567 8900"
            className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${errors.phone ? 'border-red-400' : 'border-gray-200'}`} />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
        </div>

        {/* Class */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Class Applying For</label>
          <select name="class" value={form.class} onChange={handleChange}
            className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white ${errors.class ? 'border-red-400' : 'border-gray-200'}`}>
            <option value="">Select a class</option>
            {classes.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.class && <p className="text-red-500 text-xs mt-1">{errors.class}</p>}
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location / Area</label>
          <input name="location" value={form.location} onChange={handleChange}
            placeholder="e.g. Nairobi, Westlands"
            className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${errors.location ? 'border-red-400' : 'border-gray-200'}`} />
          {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
        </div>
      </div>

      {serverError && (
        <div className="mt-5 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
          {serverError}
        </div>
      )}

      <button type="submit" disabled={loading}
        className="mt-7 w-full bg-primary hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-60">
        {loading ? (
          <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Submitting...</>
        ) : 'Submit Application →'}
      </button>

      <p className="text-center text-xs text-gray-400 mt-4">
        A confirmation email will be sent to your email address after submission.
      </p>
    </form>
  );
}
