import React from "react";

const TextArea = ({ className, ...props }) => {
  return (
    <textarea
      className={`flex h-10 w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none focus:border-primary1 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    ></textarea>
  );
};

export default TextArea;
