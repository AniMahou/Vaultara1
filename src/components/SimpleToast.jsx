// src/components/SimpleToast.jsx
import React, { useEffect } from 'react';
import '../styles/marketplace.css';

export default function SimpleToast({ id, message = '', duration = 2200, onClose }) {
  useEffect(() => {
    if (!id) return;
    const t = setTimeout(() => {
      onClose?.();
    }, duration);
    return () => clearTimeout(t);
  }, [id, duration, onClose]);

  if (!id) return null;

  return (
    <div className="toast-root">
      <div className="toast-card">
        <div className="toast-message">{message}</div>
      </div>
    </div>
  );
}
