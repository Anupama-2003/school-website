import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

// ── Static fallback shown while loading or if API is offline ──────────────────
const FALLBACK = [
  { _id: '1', name: 'Sarah Mitchell', role: 'Parent', rating: 5, message: 'Aionpixel School completely transformed my child\'s love for learning. The teachers are incredibly dedicated and the environment is so nurturing.' },
  { _id: '2', name: 'James Kariuki',  role: 'Alumni', rating: 5, message: 'The teachers here genuinely care about every student\'s success. I credit my career achievements to the strong foundation I got here.' },
  { _id: '3', name: 'Priya Ramesh',   role: 'Parent', rating: 5, message: 'Excellent curriculum, safe environment, and amazing extracurricular activities. My daughter looks forward to school every single day!' },
  { _id: '4', name: 'David Lowe',     role: 'Student', rating: 4, message: 'I love the sports programs and the way teachers make learning fun. Aionpixel is the best school I\'ve ever attended.' },
  { _id: '5', name: 'Amina Hassan',   role: 'Parent', rating: 5, message: 'The school\'s focus on both academics and character development is exactly what I wanted for my children. Truly outstanding.' },
];

const ROLES = ['Parent', 'Student', 'Alumni', 'Teacher', 'Other'];
const initialForm = { name: '', role: 'Parent', message: '', rating: 5 };

// ── Star display ──────────────────────────────────────────────────────────────
function Stars({ rating, size = 'text-xl', interactive = false, onRate }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i}
          onClick={() => interactive && onRate && onRate(i + 1)}
          className={`${size} transition ${i < rating ? 'text-secondary' : 'text-gray-200'} ${interactive ? 'cursor-pointer hover:scale-125' : ''}`}>
          ★
        </span>
      ))}
    </div>
  );
}

// ── Avatar ────────────────────────────────────────────────────────────────────
function Avatar({ name, image, size = 'w-14 h-14', textSize = 'text-lg' }) {
  const initials = name?.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  return image
    ? <img src={image} alt={name} className={`${size} rounded-full object-cover ring-2 ring-primary/20`} />
    : <div className={`${size} rounded-full bg-gradient-to-br from-primary to-blue-700 text-white flex items-center justify-center font-bold ${textSize} shrink-0`}>{initials}</div>;
}

// ── Submit form ───────────────────────────────────────────────────────────────
function SubmitForm({ onClose }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 20) e.message = 'At least 20 characters';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e_ = validate();
    if (Object.keys(e_).length) return setErrors(e_);
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/testimonials', form);
      setDone(true);
    } catch { setErrors({ server: 'Submission failed. Please try again.' }); }
    finally { setLoading(false); }
  };

  if (done) return (
    <div className="text-center py-8">
      <div className="text-5xl mb-3">🎉</div>
      <h4 className="font-bold text-primary text-lg mb-2">Thank You!</h4>
      <p className="text-gray-500 text-sm mb-5">Your testimonial has been submitted and is pending review.</p>
      <button onClick={onClose} className="text-primary font-semibold text-sm hover:underline">Close</button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Your Name</label>
          <input value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: '' }); }}
            placeholder="Full name"
            className={`w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${errors.name ? 'border-red-400' : 'border-gray-200'}`} />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Role</label>
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white">
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-2">Your Rating</label>
        <Stars rating={form.rating} size="text-3xl" interactive onRate={(r) => setForm({ ...form, rating: r })} />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Your Message</label>
        <textarea value={form.message} onChange={(e) => { setForm({ ...form, message: e.target.value }); setErrors({ ...errors, message: '' }); }}
          rows={4} placeholder="Share your experience (min 20 characters)..."
          className={`w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none ${errors.message ? 'border-red-400' : 'border-gray-200'}`} />
        <div className="flex justify-between mt-1">
          {errors.message ? <p className="text-red-500 text-xs">{errors.message}</p> : <span />}
          <p className={`text-xs ${form.message.length >= 20 ? 'text-green-500' : 'text-gray-300'}`}>{form.message.length}/20</p>
        </div>
      </div>

      {errors.server && <p className="text-red-500 text-xs">{errors.server}</p>}

      <div className="flex gap-3 pt-1">
        <button type="button" onClick={onClose}
          className="flex-1 border border-gray-200 text-gray-500 py-2.5 rounded-xl text-sm hover:bg-gray-50 transition">
          Cancel
        </button>
        <button type="submit" disabled={loading}
          className="flex-1 bg-primary text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-800 transition disabled:opacity-60 flex items-center justify-center gap-2">
          {loading ? <><span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />Submitting...</> : 'Submit Review'}
        </button>
      </div>
    </form>
  );
}

// ── Rating stats bar ──────────────────────────────────────────────────────────
function RatingBar({ rating, count, total }) {
  const pct = total ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-gray-500 w-3">{rating}</span>
      <span className="text-secondary text-sm">★</span>
      <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
        <div className="bg-secondary h-full rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-gray-400 w-5 text-right">{count}</span>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function TestimonialSlider() {
  const [testimonials, setTestimonials] = useState(FALLBACK);
  const [stats, setStats] = useState(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState('next');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:5000/api/testimonials')
      .then((res) => { if (res.data.data?.length) setTestimonials(res.data.data); })
      .catch(() => {});
    axios.get('http://localhost:5000/api/testimonials/stats')
      .then((res) => setStats(res.data.data))
      .catch(() => {});
  }, []);

  const go = useCallback((dir) => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => dir === 'next'
        ? (c + 1) % testimonials.length
        : (c === 0 ? testimonials.length - 1 : c - 1));
      setAnimating(false);
    }, 300);
  }, [animating, testimonials.length]);

  useEffect(() => {
    if (paused || showForm) return;
    const t = setInterval(() => go('next'), 5000);
    return () => clearInterval(t);
  }, [paused, showForm, go]);

  const t = testimonials[current];

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-blue-50 via-white to-blue-50"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-secondary uppercase tracking-widest">Testimonials</span>
          <h2 className="text-3xl font-bold text-primary mt-2">What Our Community Says</h2>
          {stats && (
            <div className="flex items-center justify-center gap-2 mt-3">
              <Stars rating={Math.round(stats.avgRating)} size="text-lg" />
              <span className="font-bold text-gray-700">{stats.avgRating}</span>
              <span className="text-gray-400 text-sm">({stats.total} reviews)</span>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">

          {/* ── Slider card ── */}
          <div className="md:col-span-2">
            <div className="relative bg-white rounded-3xl shadow-xl p-8 md:p-12 overflow-hidden min-h-[320px]">
              {/* Decorative quote */}
              <div className="absolute top-4 left-6 text-8xl text-primary/5 font-serif leading-none select-none">"</div>
              <div className="absolute bottom-4 right-6 text-8xl text-primary/5 font-serif leading-none select-none rotate-180">"</div>

              {/* Slide content */}
              <div className={`transition-all duration-300 ${animating ? (direction === 'next' ? '-translate-x-4 opacity-0' : 'translate-x-4 opacity-0') : 'translate-x-0 opacity-100'}`}>
                <Stars rating={t.rating} size="text-2xl" />

                <p className="text-gray-600 text-lg leading-relaxed mt-5 mb-8 italic">
                  "{t.message}"
                </p>

                <div className="flex items-center gap-4">
                  <Avatar name={t.name} image={t.image} />
                  <div>
                    <p className="font-bold text-gray-800 text-base">{t.name}</p>
                    <p className="text-sm text-gray-400">{t.role} · Aionpixel School</p>
                  </div>
                  {t.featured && (
                    <span className="ml-auto text-xs bg-secondary/10 text-secondary font-semibold px-3 py-1 rounded-full border border-secondary/20">
                      ⭐ Featured
                    </span>
                  )}
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                <div className="flex gap-2">
                  <button onClick={() => go('prev')}
                    className="w-10 h-10 rounded-full border border-gray-200 text-gray-500 hover:border-primary hover:text-primary hover:bg-blue-50 transition font-bold text-lg">
                    ‹
                  </button>
                  <button onClick={() => go('next')}
                    className="w-10 h-10 rounded-full border border-gray-200 text-gray-500 hover:border-primary hover:text-primary hover:bg-blue-50 transition font-bold text-lg">
                    ›
                  </button>
                </div>

                {/* Dots */}
                <div className="flex gap-1.5">
                  {testimonials.map((_, i) => (
                    <button key={i} onClick={() => { setDirection(i > current ? 'next' : 'prev'); setCurrent(i); }}
                      className={`rounded-full transition-all duration-300 ${i === current ? 'bg-primary w-6 h-2.5' : 'bg-gray-200 w-2.5 h-2.5 hover:bg-gray-400'}`} />
                  ))}
                </div>

                <span className="text-xs text-gray-400 font-medium">
                  {current + 1} / {testimonials.length}
                </span>
              </div>
            </div>

            {/* All testimonials mini grid */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {testimonials.slice(0, 3).map((item, i) => (
                <button key={item._id} onClick={() => { setDirection(i > current ? 'next' : 'prev'); setCurrent(i); }}
                  className={`text-left p-3 rounded-2xl border transition ${i === current ? 'border-primary bg-blue-50' : 'border-gray-100 bg-white hover:border-gray-300'}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Avatar name={item.name} image={item.image} size="w-6 h-6" textSize="text-xs" />
                    <span className="text-xs font-semibold text-gray-700 truncate">{item.name.split(' ')[0]}</span>
                  </div>
                  <Stars rating={item.rating} size="text-xs" />
                </button>
              ))}
            </div>
          </div>

          {/* ── Sidebar ── */}
          <div className="space-y-5">
            {/* Rating breakdown */}
            {stats && (
              <div className="bg-white rounded-2xl shadow p-6">
                <div className="text-center mb-4">
                  <p className="text-5xl font-extrabold text-primary">{stats.avgRating}</p>
                  <Stars rating={Math.round(stats.avgRating)} size="text-xl" />
                  <p className="text-xs text-gray-400 mt-1">{stats.total} verified reviews</p>
                </div>
                <div className="space-y-2">
                  {stats.breakdown.map((b) => (
                    <RatingBar key={b.rating} rating={b.rating} count={b.count} total={stats.total} />
                  ))}
                </div>
              </div>
            )}

            {/* Submit CTA / Form */}
            <div className="bg-white rounded-2xl shadow p-6">
              {showForm ? (
                <>
                  <h4 className="font-bold text-primary mb-4">Share Your Experience</h4>
                  <SubmitForm onClose={() => setShowForm(false)} />
                </>
              ) : (
                <div className="text-center">
                  <div className="text-4xl mb-3">💬</div>
                  <h4 className="font-bold text-gray-800 mb-2">Share Your Story</h4>
                  <p className="text-gray-400 text-sm mb-5">
                    Are you a parent, student, or alumni? We'd love to hear about your experience.
                  </p>
                  <button onClick={() => setShowForm(true)}
                    className="w-full bg-primary text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-800 transition">
                    Write a Review
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
