import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getBlog, getRelatedBlogs } from '../services/blogService';

const CATEGORY_COLORS = {
  News: 'bg-blue-100 text-blue-700',
  Events: 'bg-purple-100 text-purple-700',
  Academic: 'bg-green-100 text-green-700',
  Sports: 'bg-orange-100 text-orange-700',
  Alumni: 'bg-pink-100 text-pink-700',
  General: 'bg-gray-100 text-gray-600',
};

export default function BlogDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    getBlog(slug)
      .then((res) => {
        setPost(res.data.data);
        return getRelatedBlogs(res.data.data.category);
      })
      .then((res) => setRelated(res.data.data.filter((r) => r.slug !== slug)))
      .catch((err) => { if (err.response?.status === 404) setNotFound(true); })
      .finally(() => setLoading(false));
  }, [slug]);

  const shareUrl = window.location.href;

  if (loading) return (
    <div className="max-w-3xl mx-auto px-6 py-20 animate-pulse space-y-6">
      <div className="h-8 bg-gray-200 rounded w-3/4" />
      <div className="h-4 bg-gray-200 rounded w-1/2" />
      <div className="h-72 bg-gray-200 rounded-2xl" />
      {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-4 bg-gray-200 rounded" />)}
    </div>
  );

  if (notFound) return (
    <div className="text-center py-32">
      <div className="text-7xl mb-4">📭</div>
      <h2 className="text-2xl font-bold text-gray-700 mb-2">Post Not Found</h2>
      <p className="text-gray-400 mb-6">This post may have been removed or the link is incorrect.</p>
      <Link to="/blog" className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-800 transition">
        Back to Blog
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero image */}
      <div className="relative w-full h-72 md:h-96 overflow-hidden">
        {post.image
          ? <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          : <div className="w-full h-full bg-gradient-to-br from-primary to-blue-800 flex items-center justify-center text-8xl">📰</div>
        }
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-6 left-6 right-6">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${CATEGORY_COLORS[post.category] || CATEGORY_COLORS.General}`}>
            {post.category}
          </span>
          <h1 className="text-white text-3xl md:text-4xl font-extrabold mt-3 max-w-3xl leading-tight drop-shadow">
            {post.title}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10 items-start">
        {/* Main content */}
        <article className="md:col-span-2">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6 pb-6 border-b border-gray-200">
            <span className="flex items-center gap-1.5">
              <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                {post.author?.[0]?.toUpperCase()}
              </span>
              {post.author}
            </span>
            <span>·</span>
            <span>📅 {new Date(post.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span>·</span>
            <span>⏱ {post.readTime} min read</span>
            <span>·</span>
            <span>👁 {post.views} views</span>
          </div>

          {/* Excerpt */}
          <p className="text-lg text-gray-600 font-medium leading-relaxed mb-8 italic border-l-4 border-primary pl-4">
            {post.excerpt}
          </p>

          {/* Content */}
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
            {post.content}
          </div>

          {/* Share */}
          <div className="mt-10 pt-6 border-t border-gray-200">
            <p className="text-sm font-semibold text-gray-600 mb-3">Share this post:</p>
            <div className="flex gap-3">
              {[
                { label: 'Twitter', color: 'bg-sky-500', href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${post.title}` },
                { label: 'Facebook', color: 'bg-blue-600', href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
                { label: 'WhatsApp', color: 'bg-green-500', href: `https://wa.me/?text=${post.title} ${shareUrl}` },
                { label: 'Copy Link', color: 'bg-gray-500', href: null },
              ].map((s) => (
                s.href
                  ? <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                      className={`${s.color} text-white text-xs font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition`}>
                      {s.label}
                    </a>
                  : <button key={s.label} onClick={() => navigator.clipboard.writeText(shareUrl)}
                      className={`${s.color} text-white text-xs font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition`}>
                      {s.label}
                    </button>
              ))}
            </div>
          </div>

          {/* Back button */}
          <button onClick={() => navigate('/blog')}
            className="mt-8 flex items-center gap-2 text-primary font-semibold hover:underline text-sm">
            ← Back to Blog
          </button>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Author card */}
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold mx-auto mb-3">
              {post.author?.[0]?.toUpperCase()}
            </div>
            <p className="font-bold text-gray-800">{post.author}</p>
            <p className="text-sm text-gray-400">Aionpixel School</p>
          </div>

          {/* Related posts */}
          {related.length > 0 && (
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="font-bold text-primary mb-4">Related Posts</h3>
              <div className="space-y-4">
                {related.map((r) => (
                  <Link key={r._id} to={`/blog/${r.slug}`}
                    className="flex gap-3 group hover:bg-gray-50 rounded-xl p-2 transition">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-blue-100 flex items-center justify-center text-2xl">
                      {r.image ? <img src={r.image} alt={r.title} className="w-full h-full object-cover" /> : '📰'}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800 group-hover:text-primary transition line-clamp-2">{r.title}</p>
                      <p className="text-xs text-gray-400 mt-1">{new Date(r.createdAt).toLocaleDateString()}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Categories */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-bold text-primary mb-4">Categories</h3>
            <div className="flex flex-wrap gap-2">
              {['News', 'Events', 'Academic', 'Sports', 'Alumni', 'General'].map((cat) => (
                <Link key={cat} to={`/blog?category=${cat}`}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full ${CATEGORY_COLORS[cat]}`}>
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
