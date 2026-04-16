import React from 'react';

const variants = {
  primary: 'bg-primary text-white hover:bg-blue-800',
  secondary: 'bg-secondary text-white hover:bg-yellow-500',
  outline: 'border border-primary text-primary hover:bg-primary hover:text-white',
};

export default function Button({ children, variant = 'primary', onClick, type = 'button', className = '', disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-2 rounded-lg font-medium transition ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
}
