"use client";

import React, { useState } from "react";

const FAQCard = ({ item }) => {
  const [openItems, setOpenItems] = useState([]);

  const toggleItem = (index) => {
    setOpenItems((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <div
      key={item.id}
      className={`border max-w-[558px]  rounded-[6px] overflow-hidden shadow-md ${
        openItems.includes(item.id)
          ? "bg-primary2 text-white"
          : "bg-white text-primary1"
      }`}
    >
      <button
        onClick={() => toggleItem(item.id)}
        className="w-full px-6 py-4 flex items-start text-left focus:outline-none"
        aria-expanded={openItems.includes(item.id)}
      >
        <div className="flex items-center w-full">
          <div className="mr-4 flex items-center justify-center">
            <span className="text-lg font-medium leading-none">
              {openItems.includes(item.id) ? "−" : "+"}
            </span>
          </div>
          <span className="text-left font-medium lg:text-[18px] text-[12px]">{item.question}</span>
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          openItems.includes(item.id)
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-4 pl-[42px]">{item.answer}</div>
      </div>
    </div>
  );
};

export default FAQCard;
