import React, { useEffect, useState } from 'react';
import axios from 'axios';

const categories = ['all', 'general', 'sports', 'events', 'academics'];

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/gallery')
      .then((res) => setImages(Array.isArray(res.data) ? res.data : res.data.data ?? []))
      .catch(() => setImages([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? images : images.filter((img) => img.category === filter);

  return (
    <div className="max-w-6xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-primary mb-4 text-center">Gallery</h1>
      <p className="text-center text-gray-500 mb-8">A glimpse into life at Aionpixel School.</p>

      <div className="flex justify-center gap-3 mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1.5 rounded-full text-sm capitalize border transition ${
              filter === cat ? 'bg-primary text-white border-primary' : 'text-gray-600 hover:border-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center text-gray-400">Loading...</p>
      ) : filtered.length === 0 ? (
        <p className="text-center text-gray-400">No images found.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((img) => (
            <div key={img._id} className="rounded-xl overflow-hidden shadow hover:scale-105 transition">
              <img src={img.imageUrl} alt={img.title} className="w-full h-48 object-cover" />
              <p className="text-center text-sm text-gray-600 py-2">{img.title}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
