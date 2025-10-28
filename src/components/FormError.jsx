import React from 'react';

const FormError = ({ error, className = "" }) => {
  if (!error) return null;
  
  return (
    <p className={`text-red-500 mt-1 text-sm ${className}`}>
      {error.message}
    </p>
  );
};

export default FormError;