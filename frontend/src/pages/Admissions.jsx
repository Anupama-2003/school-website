import React from 'react';
import AdmissionForm from '../components/AdmissionForm';

const steps = [
  { step: '01', title: 'Fill the Form', desc: 'Complete the online admission form with student and parent details.' },
  { step: '02', title: 'Application Review', desc: 'Our admissions team reviews your application within 3–5 business days.' },
  { step: '03', title: 'Entrance Assessment', desc: 'Shortlisted students are invited for a brief assessment and interview.' },
  { step: '04', title: 'Admission Confirmed', desc: 'Receive your admission letter and complete the enrollment process.' },
];

export default function Admissions() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Hero */}
      <div className="bg-gradient-to-r from-primary to-blue-800 text-white py-16 px-6 text-center">
        <span className="text-sm font-semibold bg-white/10 border border-white/20 px-4 py-1 rounded-full">
          🎓 Admissions Open — 2025
        </span>
        <h1 className="text-4xl font-extrabold mt-4 mb-3">Apply to Aionpixel School</h1>
        <p className="text-blue-200 max-w-xl mx-auto">
          Join a community of learners, innovators, and future leaders. Start your application today.
        </p>
      </div>

      {/* Admission Steps */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-primary text-center mb-10">How the Admission Process Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div key={s.step} className="text-center p-6 border border-gray-100 rounded-2xl hover:shadow transition">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Info side by side */}
      <section className="py-14 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 items-start">
          {/* Info panel */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="font-bold text-primary text-lg mb-4">📋 Requirements</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                {['Previous academic records', 'Birth certificate copy', 'Parent/Guardian ID copy', 'Passport-size photo', 'Completed application form'].map((r) => (
                  <li key={r} className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span> {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="font-bold text-primary text-lg mb-4">📅 Key Dates</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li><span className="font-semibold">Applications Open:</span> Jan 1, 2025</li>
                <li><span className="font-semibold">Deadline:</span> Mar 31, 2025</li>
                <li><span className="font-semibold">Assessments:</span> Apr 10–20, 2025</li>
                <li><span className="font-semibold">Results:</span> May 1, 2025</li>
              </ul>
            </div>
            <div className="bg-primary text-white rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-2">Need Help?</h3>
              <p className="text-blue-200 text-sm mb-4">Our admissions team is happy to assist you.</p>
              <p className="text-sm">📞 +1 234 567 8900</p>
              <p className="text-sm">✉️ admissions@aionpixel.edu</p>
            </div>
          </div>

          {/* Form — spans 2 columns */}
          <div className="md:col-span-2">
            <AdmissionForm />
          </div>
        </div>
      </section>
    </div>
  );
}
