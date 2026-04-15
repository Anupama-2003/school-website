import React from 'react';

const subjects = [
  { grade: 'Primary (1–5)', subjects: ['Mathematics', 'English', 'Science', 'Social Studies', 'Art'] },
  { grade: 'Middle (6–8)', subjects: ['Algebra', 'Literature', 'Biology', 'History', 'Computer Science'] },
  { grade: 'High (9–12)', subjects: ['Calculus', 'Physics', 'Chemistry', 'Economics', 'Programming'] },
];

export default function Curriculum() {
  return (
    <div className="max-w-5xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-primary mb-10 text-center">Curriculum</h1>
      <div className="space-y-8">
        {subjects.map((s) => (
          <div key={s.grade} className="bg-white shadow rounded-xl p-6">
            <h2 className="text-xl font-semibold text-primary mb-4">{s.grade}</h2>
            <div className="flex flex-wrap gap-3">
              {s.subjects.map((sub) => (
                <span key={sub} className="bg-blue-100 text-primary px-4 py-1 rounded-full text-sm">{sub}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
