import React from "react";

const Button = ({ type, children, className, disabled, ...props }) => {
  return (
    <button
      type={type}
      className={`flex justify-center items-center gap-3 px-4 py-2 ${className}`}
      {...props}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
