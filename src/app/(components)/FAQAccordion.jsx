import { FAQCard } from "@/components";
import React from "react";

const FAQAccordion = ({ items, className = "" }) => {
  return (
    <div className={`container mx-auto  ${className}`}>
      <div className="grid max-w-[1146px] mx-auto lg:grid-cols-2 sm:grid-cols-1 items-center justify-center gap-5">
        {items.map((item) => (
          <FAQCard item={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

export default FAQAccordion;
