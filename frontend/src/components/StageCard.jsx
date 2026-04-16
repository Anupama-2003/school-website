import React, { useState } from 'react';

export default function StageCard({ stage, index }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`rounded-3xl border-2 transition-all duration-300 overflow-hidden ${open ? 'border-primary shadow-xl' : 'border-gray-100 shadow hover:shadow-md hover:border-blue-200'}`}>
      {/* Card Header */}
      <div
        className={`flex items-center justify-between p-6 cursor-pointer select-none ${open ? 'bg-primary text-white' : 'bg-white'}`}
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-5">
          {/* Stage number badge */}
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-extrabold shrink-0 ${open ? 'bg-white/20 text-white' : 'bg-blue-50 text-primary'}`}>
            {String(index + 1).padStart(2, '0')}
          </div>
          {/* Icon + title */}
          <div className="flex items-center gap-4">
            <span className="text-4xl">{stage.icon}</span>
            <div>
              <p className={`text-xs font-semibold uppercase tracking-widest mb-0.5 ${open ? 'text-blue-200' : 'text-secondary'}`}>
                {stage.tag}
              </p>
              <h3 className={`text-xl font-bold ${open ? 'text-white' : 'text-gray-800'}`}>{stage.title}</h3>
              <p className={`text-sm mt-0.5 ${open ? 'text-blue-200' : 'text-gray-400'}`}>{stage.grades}</p>
            </div>
          </div>
        </div>

        {/* Age badge + toggle */}
        <div className="flex items-center gap-4">
          <span className={`hidden md:block text-sm font-medium px-4 py-1.5 rounded-full ${open ? 'bg-white/20 text-white' : 'bg-blue-50 text-primary'}`}>
            Ages {stage.ages}
          </span>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${open ? 'bg-white/20 text-white rotate-180' : 'bg-gray-100 text-gray-500'}`}>
            ▾
          </div>
        </div>
      </div>

      {/* Expandable Content */}
      {open && (
        <div className="bg-white px-6 pb-8 pt-6 grid md:grid-cols-3 gap-8 border-t border-gray-100">
          {/* Description */}
          <div className="md:col-span-3">
            <p className="text-gray-600 leading-relaxed">{stage.description}</p>
          </div>

          {/* Subjects */}
          <div>
            <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
              <span className="text-lg">📘</span> Core Subjects
            </h4>
            <ul className="space-y-2">
              {stage.subjects.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Activities */}
          <div>
            <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
              <span className="text-lg">🎯</span> Activities
            </h4>
            <ul className="space-y-2">
              {stage.activities.map((a) => (
                <li key={a} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* Outcomes */}
          <div>
            <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
              <span className="text-lg">🏆</span> Learning Outcomes
            </h4>
            <ul className="space-y-2">
              {stage.outcomes.map((o) => (
                <li key={o} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-green-500 shrink-0">✓</span>
                  {o}
                </li>
              ))}
            </ul>
          </div>

          {/* Subject tags */}
          <div className="md:col-span-3 flex flex-wrap gap-2 pt-2 border-t border-gray-100">
            {stage.subjects.map((s) => (
              <span key={s} className="bg-blue-50 text-primary text-xs font-medium px-3 py-1 rounded-full border border-blue-100">
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
