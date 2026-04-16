import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Admissions from './pages/Admissions';
import Curriculum from './pages/Curriculum';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Parents from './pages/Parents';
import Careers from './pages/Careers';
import Gallery from './pages/Gallery';

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Navbar />
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/about"       element={<About />} />
        <Route path="/admissions"  element={<Admissions />} />
        <Route path="/curriculum"  element={<Curriculum />} />
        <Route path="/contact"     element={<Contact />} />
        <Route path="/blog"        element={<Blog />} />
        <Route path="/blog/:slug"  element={<BlogDetail />} />
        <Route path="/parents"     element={<Parents />} />
        <Route path="/careers"     element={<Careers />} />
        <Route path="/gallery"     element={<Gallery />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
