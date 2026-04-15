import React from 'react';
import AdmissionForm from '../components/AdmissionForm';

export default function Admissions() {
  return (
    <div className="py-16 px-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold text-primary text-center mb-4">Admissions</h1>
      <p className="text-center text-gray-500 mb-10">Fill out the form below to apply for admission.</p>
      <AdmissionForm />
    </div>
  );
}
