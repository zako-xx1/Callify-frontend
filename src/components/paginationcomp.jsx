import React from 'react'
import {Pagination,PaginationItemType} from "@heroui/pagination";


export const ChevronIcon = (props) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <path
        d="M15.5 19l-7-7 7-7"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
};

// Utility to join class names
const cn = (...classes) => classes.filter(Boolean).join(' ');




const Paginationcomp = () => {
  const renderItem = ({ref, key, value, isActive, onNext, onPrevious, setPage, className}) => {
    if (value === PaginationItemType.NEXT) {
      return (
        <button
          key={key}
          className={cn(className, "bg-default-200/50 min-w-8 w-8 h-8")}
          onClick={onNext}
        >
          <ChevronIcon className="rotate-180" />
        </button>
      );
    }

    if (value === PaginationItemType.PREV) {
      return (
        <button
          key={key}
          className={cn(className, "bg-default-200/50 min-w-8 w-8 h-8")}
          onClick={onPrevious}
        >
          <ChevronIcon />
        </button>
      );
    }

    if (value === PaginationItemType.DOTS) {
      return (
        <button key={key} className={className}>
          ...
        </button>
      );
    }

    // cursor is the default item
    return (
      <button
        key={key}
        ref={ref}
        className={cn(
          className,
          isActive
            ? "!bg-[#ED47FF] !text-white font-bold border-none rounded-[5px]"
            : "!bg-[#F5F5F5] !text-[#6B7280] font-semibold border-none rounded-[5px]",
        )}
        onClick={() => setPage(value)}
      >
        {value}
      </button>
    );
  };

  return (
    <Pagination
      disableCursorAnimation
      showControls
      className="gap-2"
      initialPage={1}
      radius="14px"
      renderItem={renderItem}
      total={10}
      variant="light"
    />
  );
}

export default Paginationcomp