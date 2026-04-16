import React, { useState, useEffect } from 'react';

export default function ImageCarousel({ images = [], autoPlay = true, interval = 3000 }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!autoPlay || images.length === 0) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % images.length), interval);
    return () => clearInterval(timer);
  }, [autoPlay, images.length, interval]);

  if (images.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden rounded-xl">
      <img
        src={images[current].src}
        alt={images[current].alt || ''}
        className="w-full h-72 object-cover transition-all duration-500"
      />
      <div className="absolute inset-0 flex items-center justify-between px-4">
        <button onClick={() => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1))}
          className="bg-black/40 text-white w-9 h-9 rounded-full hover:bg-black/60 transition">‹</button>
        <button onClick={() => setCurrent((c) => (c + 1) % images.length)}
          className="bg-black/40 text-white w-9 h-9 rounded-full hover:bg-black/60 transition">›</button>
      </div>
      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
        {images.map((_, i) => (
          <span key={i} onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full cursor-pointer transition ${i === current ? 'bg-white' : 'bg-white/40'}`} />
        ))}
      </div>
    </div>
  );
}
