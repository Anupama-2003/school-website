import React from 'react';

export default function FormInput({ label, name, type = 'text', value, onChange, placeholder, required = false, rows }) {
  const base = 'w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm';

  return (
    <div className="flex flex-col gap-1">
      {label && <label htmlFor={name} className="text-sm font-medium text-gray-700">{label}</label>}
      {type === 'textarea' ? (
        <textarea id={name} name={name} value={value} onChange={onChange}
          placeholder={placeholder} required={required} rows={rows || 4} className={base} />
      ) : (
        <input id={name} name={name} type={type} value={value} onChange={onChange}
          placeholder={placeholder} required={required} className={base} />
      )}
    </div>
  );
}
