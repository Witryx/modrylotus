import React from 'react';
import { CheckCircle } from 'lucide-react';

const Toast = ({ message }) => {
  if (!message) return null;

  return (
    <div className="toast">
      <CheckCircle size={16} />
      <span>{message}</span>
    </div>
  );
};

export default Toast;
