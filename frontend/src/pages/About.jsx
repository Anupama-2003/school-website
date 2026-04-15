import React from 'react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-primary mb-6">About Us</h1>
      <p className="text-gray-600 text-lg mb-4">
        BrightFuture School has been a beacon of academic excellence since 1995. We are committed to
        providing a safe, inclusive, and stimulating environment where every student can thrive.
      </p>
      <p className="text-gray-600 text-lg mb-4">
        Our dedicated faculty, modern facilities, and comprehensive curriculum ensure that students
        are well-prepared for the challenges of tomorrow.
      </p>
      <div className="grid md:grid-cols-3 gap-6 mt-10 text-center">
        {[['500+', 'Students'], ['50+', 'Teachers'], ['25+', 'Years of Excellence']].map(([num, label]) => (
          <div key={label} className="bg-blue-50 rounded-xl p-6">
            <p className="text-4xl font-bold text-primary">{num}</p>
            <p className="text-gray-600 mt-1">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
