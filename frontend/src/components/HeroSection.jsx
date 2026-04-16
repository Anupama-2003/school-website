import React from 'react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary via-blue-700 to-blue-900 text-white overflow-hidden">
      {/* Background decorative circles */}
      <div className="absolute top-[-80px] right-[-80px] w-96 h-96 bg-white/5 rounded-full" />
      <div className="absolute bottom-[-60px] left-[-60px] w-72 h-72 bg-white/5 rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 py-28 flex flex-col md:flex-row items-center gap-12">
        {/* Left content */}
        <div className="flex-1 text-center md:text-left">
          <span className="inline-block bg-secondary/20 border border-secondary text-secondary text-sm font-semibold px-4 py-1 rounded-full mb-6">
            🎓 Admissions Open 2025
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Shaping <span className="text-secondary">Bright</span> Futures,<br />One Student at a Time
          </h1>
          <p className="text-blue-200 text-lg mb-10 max-w-xl">
            Aionpixel School offers world-class education, modern facilities, and a nurturing environment where every child thrives academically and personally.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <Link to="/admissions"
              className="bg-secondary hover:bg-yellow-500 text-white font-semibold px-8 py-3 rounded-full transition shadow-lg">
              Apply Now →
            </Link>
            <Link to="/about"
              className="border border-white/50 hover:bg-white/10 text-white font-semibold px-8 py-3 rounded-full transition">
              Learn More
            </Link>
          </div>
        </div>

        {/* Right content — feature cards */}
        <div className="flex-1 grid grid-cols-2 gap-4 w-full max-w-sm">
          {[
            { icon: '📚', label: 'Quality Curriculum' },
            { icon: '🏆', label: 'Award-Winning Faculty' },
            { icon: '💻', label: 'Modern Facilities' },
            { icon: '🌍', label: 'Holistic Development' },
          ].map((f) => (
            <div key={f.label} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-5 text-center hover:bg-white/20 transition">
              <div className="text-4xl mb-2">{f.icon}</div>
              <p className="text-sm font-medium">{f.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
