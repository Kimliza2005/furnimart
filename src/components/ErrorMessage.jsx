'use client';
import React, { useState, useEffect } from 'react';

let setGlobalError;

export function showError(message) {
  if (setGlobalError) setGlobalError(message);
}

export default function ErrorMessage() {
  const [error, setError] = useState(null);

  useEffect(() => {
    setGlobalError = setError;
  }, []);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  if (!error) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: 'red',
        color: 'white',
        padding: '10px 20px',
        borderRadius: 5,
        zIndex: 9999
      }}
    >
      {error}
    </div>
  );
}
