import React, { useState } from 'react';

const openings = [
  { title: 'Mathematics Teacher', type: 'Full-Time', dept: 'Academic' },
  { title: 'Science Lab Assistant', type: 'Part-Time', dept: 'Academic' },
  { title: 'School Counselor', type: 'Full-Time', dept: 'Student Services' },
  { title: 'IT Administrator', type: 'Full-Time', dept: 'Technology' },
  { title: 'Sports Coach', type: 'Part-Time', dept: 'Sports' },
];

export default function Careers() {
  const [applied, setApplied] = useState('');

  return (
    <div className="max-w-5xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-primary mb-4 text-center">Careers</h1>
      <p className="text-center text-gray-500 mb-12">Join our team and make a difference in students' lives.</p>
      <div className="space-y-4">
        {openings.map((job) => (
          <div key={job.title} className="bg-white border rounded-xl p-6 flex justify-between items-center hover:shadow transition">
            <div>
              <h3 className="text-lg font-semibold text-primary">{job.title}</h3>
              <p className="text-sm text-gray-500">{job.dept} · <span className="text-secondary font-medium">{job.type}</span></p>
            </div>
            <button
              onClick={() => setApplied(job.title)}
              className="bg-primary text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition text-sm"
            >
              {applied === job.title ? '✓ Applied' : 'Apply Now'}
            </button>
          </div>
        ))}
      </div>
      {applied && (
        <p className="mt-8 text-center text-green-600 font-medium">
          Application submitted for <span className="font-bold">{applied}</span>. We'll be in touch!
        </p>
      )}
    </div>
  );
}
