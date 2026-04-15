import React from 'react';
import Hero from '../components/Hero';
import Programs from '../components/Programs';
import WhyChoose from '../components/WhyChoose';
import Testimonials from '../components/Testimonials';
import Blog from '../components/Blog';

export default function Home() {
  return (
    <>
      <Hero />
      <Programs />
      <WhyChoose />
      <Testimonials />
      <Blog />
    </>
  );
}
