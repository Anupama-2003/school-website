import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getBlogs, createBlog, updateBlog, deleteBlog, uploadBlogImage } from '../services/blogService';

const CATEGORIES = ['All', 'News', 'Events', 'Academic', 'Sports', 'Alumni', 'General'];

const CATEGORY_COLORS = {
  News: 'bg-blue-100 text-blue-700',
  Events: 'bg-purple-100 text-purple-700',
  Academic: 'bg-green-100 text-green-700',
  Sports: 'bg-orange-100 text-orange-700',
  Alumni: 'bg-pink-100 text-pink-700',
  General: 'bg-gray-100 text-gray-600',
};

const emptyForm = { title: '', content: '', image: '', category: 'General', author: 'Admin', readTime: 3 };

function BlogCard({ post, onEdit, onDelete, isAdmin }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition group flex flex-col">
      <div className="relative overflow-hidden h-48">
        {post.image
          ? <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
          : <div className="w-full h-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center text-6xl">📰</div>
        }
        <span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${CATEGORY_COLORS[post.category] || CATEGORY_COLORS.General}`}>
          {post.category}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span>📅 {new Date(post.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          <span>·</span>
          <span>⏱ {post.readTime} min read</span>
          <span>·</span>
          <span>👁 {post.views}</span>
        </div>
        <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-2 group-hover:text-primary transition">{post.title}</h3>
        <p className="text-gray-500 text-sm line-clamp-3 flex-1">{post.content}</p>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <Link to={`/blog/${post.slug}`} className="text-primary font-semibold text-sm hover:underline">
            Read More →
          </Link>
          {isAdmin && (
            <div className="flex gap-2">
              <button onClick={() => onEdit(post)} className="text-xs bg-blue-50 text-primary px-3 py-1 rounded-lg hover:bg-blue-100 transition">Edit</button>
              <button onClick={() => onDelete(post._id)} className="text-xs bg-red-50 text-red-500 px-3 py-1 rounded-lg hover:bg-red-100 transition">Delete</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function BlogModal({ form, setForm, onSave, onClose, loading, editId }) {
  const fileRef = useRef();
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(form.image || '');

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      const res = await uploadBlogImage(file);
      setForm((f) => ({ ...f, image: res.data.imageUrl }));
    } catch { alert('Image upload failed. Please try again.'); }
    finally { setUploading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h3 className="text-xl font-bold text-primary">{editId ? 'Edit Post' : 'New Blog Post'}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
        </div>
        <div className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Post title..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
            <input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })}
              placeholder="Author name"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Blog Image</label>
            <div
              onClick={() => fileRef.current.click()}
              className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-primary transition">
              {preview ? (
                <div className="relative">
                  <img src={preview} alt="preview" className="w-full h-40 object-cover rounded-lg" />
                  {uploading && (
                    <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                      <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                  <p className="text-xs text-gray-400 mt-2">{uploading ? 'Uploading to Cloudinary...' : 'Click to change image'}</p>
                </div>
              ) : (
                <div className="py-4">
                  <div className="text-3xl mb-2">🖼️</div>
                  <p className="text-sm text-gray-500 font-medium">Click to upload image</p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG, WEBP supported</p>
                </div>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </div>

          {/* Category + Read Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                {CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Read Time (mins)</label>
              <input type="number" min={1} value={form.readTime} onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
            <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
              rows={8} placeholder="Write your blog content here..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
          </div>
        </div>
        <div className="flex gap-3 p-6 border-t">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl hover:bg-gray-50 transition text-sm font-medium">
            Cancel
          </button>
          <button onClick={onSave} disabled={loading || uploading}
            className="flex-1 bg-primary text-white py-2.5 rounded-xl hover:bg-blue-800 transition text-sm font-semibold disabled:opacity-60">
            {loading ? 'Saving...' : uploading ? 'Uploading...' : editId ? 'Update Post' : 'Publish Post'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getBlogs({ category, search, page, limit: 9 });
      setPosts(res.data.data);
      setTotalPages(res.data.pages);
      setTotal(res.data.total);
    } catch { setPosts([]); }
    finally { setLoading(false); }
  }, [category, search, page]);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const handleSearch = (e) => { e.preventDefault(); setSearch(searchInput); setPage(1); };
  const handleCategoryChange = (cat) => { setCategory(cat); setPage(1); };
  const openCreate = () => { setForm(emptyForm); setEditId(null); setShowModal(true); };
  const openEdit = (post) => {
    setForm({ title: post.title, content: post.content, image: post.image, category: post.category, author: post.author, readTime: post.readTime });
    setEditId(post._id);
    setShowModal(true);
  };
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    await deleteBlog(id);
    fetchPosts();
  };
  const handleSave = async () => {
    if (!form.title || !form.content) return alert('Title and content are required.');
    setSaving(true);
    try {
      const payload = { ...form, excerpt: form.content.slice(0, 150).trim() };
      if (editId) await updateBlog(editId, payload);
      else await createBlog(payload);
      setShowModal(false);
      fetchPosts();
    } catch (err) { alert(err.response?.data?.message || 'Error saving post'); }
    finally { setSaving(false); }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary to-blue-800 text-white py-16 px-6 text-center">
        <span className="text-sm font-semibold bg-white/10 border border-white/20 px-4 py-1 rounded-full">
          📰 School Blog & News
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-3">Insights & Updates</h1>
        <p className="text-blue-200 max-w-xl mx-auto">
          Stay informed with the latest news, events, and stories from Aionpixel School.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
          <form onSubmit={handleSearch} className="flex gap-2 w-full md:w-auto">
            <input value={searchInput} onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search posts..."
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary w-64" />
            <button type="submit" className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-800 transition">Search</button>
            {search && (
              <button type="button" onClick={() => { setSearch(''); setSearchInput(''); setPage(1); }}
                className="border border-gray-200 text-gray-500 px-4 py-2.5 rounded-xl text-sm hover:bg-gray-100 transition">Clear</button>
            )}
          </form>
          <div className="flex gap-3">
            <button onClick={() => setIsAdmin(!isAdmin)}
              className={`text-sm px-4 py-2.5 rounded-xl border transition font-medium ${isAdmin ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600 hover:border-primary'}`}>
              {isAdmin ? '🔓 Admin ON' : '🔒 Admin Mode'}
            </button>
            {isAdmin && (
              <button onClick={openCreate}
                className="bg-secondary text-white text-sm px-5 py-2.5 rounded-xl font-semibold hover:bg-yellow-500 transition">
                + New Post
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${category === cat ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600 hover:border-primary hover:text-primary'}`}>
              {cat}
            </button>
          ))}
        </div>

        {!loading && (
          <p className="text-sm text-gray-400 mb-6">
            {total} post{total !== 1 ? 's' : ''} found
            {search && <span> for "<strong className="text-gray-600">{search}</strong>"</span>}
            {category !== 'All' && <span> in <strong className="text-gray-600">{category}</strong></span>}
          </p>
        )}

        {loading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow animate-pulse">
                <div className="h-48 bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-5 bg-gray-200 rounded" />
                  <div className="h-3 bg-gray-200 rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-400 text-lg">No posts found.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {posts.map((post) => (
              <BlogCard key={post._id} post={post} onEdit={openEdit} onDelete={handleDelete} isAdmin={isAdmin} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-12">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
              className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:border-primary disabled:opacity-40 transition">
              ← Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button key={p} onClick={() => setPage(p)}
                className={`w-10 h-10 rounded-xl text-sm font-medium transition ${p === page ? 'bg-primary text-white' : 'border border-gray-200 text-gray-600 hover:border-primary'}`}>
                {p}
              </button>
            ))}
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:border-primary disabled:opacity-40 transition">
              Next →
            </button>
          </div>
        )}
      </div>

      {showModal && <BlogModal form={form} setForm={setForm} onSave={handleSave} onClose={() => setShowModal(false)} loading={saving} editId={editId} />}
    </div>
  );
}
