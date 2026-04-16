import React, { useState } from 'react';
import { submitContact } from '../services/contactService';

const ENQUIRY_TYPES = ['General', 'Admissions', 'Academics', 'Finance', 'Transport', 'Other'];

const initialForm = { name: '', email: '', phone: '', subject: '', enquiryType: 'General', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.email.trim())   e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address';
    if (form.phone && !/^\+?[\d\s\-]{7,15}$/.test(form.phone)) e.phone = 'Enter a valid phone number';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters';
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
      await submitContact(form);
      setSubmitted(true);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) return (
    <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-5">✅</div>
      <h3 className="text-2xl font-bold text-primary mb-2">Message Sent!</h3>
      <p className="text-gray-500 mb-1">Thank you, <strong>{form.name}</strong>.</p>
      <p className="text-gray-500 mb-6">We've received your enquiry and will respond within <strong>1–2 business days</strong>. A confirmation has been sent to <strong>{form.email}</strong>.</p>
      <div className="bg-gray-50 rounded-2xl p-4 text-left text-sm text-gray-600 space-y-1.5 mb-6 max-w-sm mx-auto">
        <p><span className="font-semibold">Subject:</span> {form.subject}</p>
        <p><span className="font-semibold">Enquiry Type:</span> {form.enquiryType}</p>
        <p><span className="font-semibold">Status:</span> <span className="text-blue-600 font-semibold">Pending Reply</span></p>
      </div>
      <button onClick={() => { setSubmitted(false); setForm(initialForm); }}
        className="text-primary font-semibold text-sm hover:underline">
        Send another message
      </button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white rounded-3xl shadow-lg p-8 md:p-10">
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-primary">Send Us a Message</h2>
        <p className="text-gray-400 text-sm mt-1">Fill in the form and we'll get back to you shortly.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Name */}
        <Field label="Full Name" error={errors.name}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name"
            className={input(errors.name)} />
        </Field>

        {/* Email */}
        <Field label="Email Address" error={errors.email}>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com"
            className={input(errors.email)} />
        </Field>

        {/* Phone */}
        <Field label="Phone Number" error={errors.phone} optional>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 234 567 8900"
            className={input(errors.phone)} />
        </Field>

        {/* Enquiry Type */}
        <Field label="Enquiry Type" error={errors.enquiryType}>
          <select name="enquiryType" value={form.enquiryType} onChange={handleChange}
            className={input(errors.enquiryType) + ' bg-white'}>
            {ENQUIRY_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>

        {/* Subject — full width */}
        <div className="md:col-span-2">
          <Field label="Subject" error={errors.subject}>
            <input name="subject" value={form.subject} onChange={handleChange} placeholder="What is your message about?"
              className={input(errors.subject)} />
          </Field>
        </div>

        {/* Message — full width */}
        <div className="md:col-span-2">
          <Field label="Message" error={errors.message}>
            <textarea name="message" value={form.message} onChange={handleChange}
              placeholder="Write your message here (minimum 20 characters)..."
              rows={5} className={input(errors.message) + ' resize-none'} />
            <p className={`text-xs mt-1 text-right ${form.message.length < 20 ? 'text-gray-300' : 'text-green-500'}`}>
              {form.message.length} / 20 min
            </p>
          </Field>
        </div>
      </div>

      {serverError && (
        <div className="mt-5 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
          {serverError}
        </div>
      )}

      <button type="submit" disabled={loading}
        className="mt-6 w-full bg-primary hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-60">
        {loading
          ? <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending...</>
          : '📨 Send Message'}
      </button>

      <p className="text-center text-xs text-gray-400 mt-4">
        We respect your privacy. Your information will never be shared.
      </p>
    </form>
  );
}

// Helper components
function Field({ label, error, optional, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {optional && <span className="text-gray-400 font-normal">(optional)</span>}
      </label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

function input(error) {
  return `w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition ${error ? 'border-red-400 bg-red-50' : 'border-gray-200'}`;
}
