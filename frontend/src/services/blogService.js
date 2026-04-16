import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const getBlogs = (params) => API.get('/blog', { params });
export const getBlog = (slug) => API.get(`/blog/${slug}`);
export const getRelatedBlogs = (category) => API.get(`/blog/related/${category}`);
export const createBlog = (data) => API.post('/blog', data);
export const updateBlog = (id, data) => API.put(`/blog/${id}`, data);
export const deleteBlog = (id) => API.delete(`/blog/${id}`);
export const uploadBlogImage = (file) => {
  const formData = new FormData();
  formData.append('image', file);
  return API.post('/blog/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
};
