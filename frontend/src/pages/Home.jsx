import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import StatsCounter from '../components/StatsCounter';
import TestimonialSlider from '../components/TestimonialSlider';

const programs = [
  { icon: '📚', title: 'Primary School', grade: 'Grades 1 – 5', desc: 'Building strong foundations in literacy, numeracy, and creativity.' },
  { icon: '🔬', title: 'Middle School', grade: 'Grades 6 – 8', desc: 'Developing critical thinking, science, and collaborative skills.' },
  { icon: '🎓', title: 'High School', grade: 'Grades 9 – 12', desc: 'Preparing students for university, careers, and global citizenship.' },
];

const features = [
  { icon: '🏆', title: 'Award-Winning Faculty', desc: 'Experienced educators passionate about student success.' },
  { icon: '💻', title: 'Modern Facilities', desc: 'State-of-the-art labs, libraries, and smart classrooms.' },
  { icon: '🌍', title: 'Holistic Development', desc: 'Sports, arts, music, and leadership programs.' },
  { icon: '🤝', title: 'Strong Community', desc: 'Active parent involvement and community partnerships.' },
];

const news = [
  { icon: '🔭', title: 'Annual Science Fair 2025', date: 'Jan 15, 2025', desc: 'Students showcased 60+ innovative projects to a panel of judges.' },
  { icon: '🏅', title: 'National Debate Champions', date: 'Dec 10, 2024', desc: 'Our debate team won first place at the national championships.' },
  { icon: '📖', title: 'Scholarship Applications Open', date: 'Nov 25, 2024', desc: 'Apply now for merit-based scholarships for the 2025 academic year.' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* Stats */}
      <StatsCounter />

      {/* Programs */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-secondary uppercase tracking-widest">What We Offer</span>
            <h2 className="text-3xl font-bold text-primary mt-2">Our Academic Programs</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl shadow hover:shadow-lg transition p-8 text-center group">
                <div className="text-6xl mb-4">{p.icon}</div>
                <span className="text-xs font-semibold text-secondary bg-secondary/10 px-3 py-1 rounded-full">{p.grade}</span>
                <h3 className="text-xl font-bold text-primary mt-4 mb-2">{p.title}</h3>
                <p className="text-gray-500 text-sm mb-6">{p.desc}</p>
                <Link to="/curriculum"
                  className="text-primary font-semibold text-sm hover:underline group-hover:text-secondary transition">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-secondary uppercase tracking-widest">Our Strengths</span>
            <h2 className="text-3xl font-bold text-primary mt-2">Why Choose Aionpixel?</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="text-center p-6 border border-gray-100 rounded-2xl hover:border-primary hover:shadow transition">
                <div className="text-5xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSlider />

      {/* Latest News */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-secondary uppercase tracking-widest">Stay Updated</span>
            <h2 className="text-3xl font-bold text-primary mt-2">Latest News & Events</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {news.map((n) => (
              <div key={n.title} className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
                <div className="bg-primary h-36 flex items-center justify-center text-6xl">{n.icon}</div>
                <div className="p-6">
                  <p className="text-xs text-gray-400 mb-2">{n.date}</p>
                  <h3 className="font-bold text-gray-800 text-lg mb-2">{n.title}</h3>
                  <p className="text-gray-500 text-sm">{n.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/blog" className="border border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition">
              View All News
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-6 bg-gradient-to-r from-primary to-blue-800 text-white text-center">
        <h2 className="text-4xl font-extrabold mb-4">Ready to Join Aionpixel School?</h2>
        <p className="text-blue-200 text-lg mb-10 max-w-xl mx-auto">
          Give your child the education they deserve. Applications for 2025 are now open.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/admissions"
            className="bg-secondary hover:bg-yellow-500 text-white font-semibold px-10 py-3 rounded-full transition shadow-lg">
            Apply Now
          </Link>
          <Link to="/contact"
            className="border border-white/50 hover:bg-white/10 text-white font-semibold px-10 py-3 rounded-full transition">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
