import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary to-blue-700 text-white py-24 px-6 text-center">
      <h1 className="text-5xl font-bold mb-4">Welcome to BrightFuture School</h1>
      <p className="text-xl mb-8 max-w-2xl mx-auto">
        Nurturing young minds with quality education, values, and innovation.
      </p>
      <Link to="/admissions" className="bg-secondary text-white px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition">
        Apply Now
      </Link>
    </section>
  );
}
