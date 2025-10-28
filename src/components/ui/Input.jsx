import React from "react";

const Input = React.forwardRef(({ className = "", ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={`flex h-10 w-full border border-[#737373] px-4 py-2 text-sm outline-none focus:border-primary1 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
});
// Add this line to fix the error
Input.displayName = "Input";
export default Input;
