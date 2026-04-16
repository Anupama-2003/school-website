import React, { useEffect, useRef, useState } from 'react';

const stats = [
  { icon: '🎓', label: 'Students Enrolled', value: 1200, suffix: '+' },
  { icon: '👩‍🏫', label: 'Qualified Teachers', value: 80, suffix: '+' },
  { icon: '🏆', label: 'Awards Won', value: 50, suffix: '+' },
  { icon: '📅', label: 'Years of Excellence', value: 25, suffix: '' },
];

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(start);
        }, 20);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function StatsCounter() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.label}
            className="flex flex-col items-center text-center bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition">
            <div className="text-5xl mb-3">{s.icon}</div>
            <p className="text-4xl font-extrabold text-primary mb-1">
              <Counter target={s.value} suffix={s.suffix} />
            </p>
            <p className="text-gray-500 text-sm font-medium">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
