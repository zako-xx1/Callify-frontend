'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import Filter from './Filter';
import Cards from './Card';
import { Dropdown } from 'react-day-picker';

const CategoriesTabs = ({ activeTab, onTabClick, handlePriceRange, data }) => {
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const tabs = [
    {
      displayName: 'All',
      categoryValue: 'All',
    },
    {
      displayName: 'Model',
      categoryValue: 'Model',
    },
    {
      displayName: 'Internet Personality',
      categoryValue: 'Internet Personality',
    },
    {
      displayName: 'Career Guidance',
      categoryValue: 'Career Guidance',
    },
    {
      displayName: 'Travel',
      categoryValue: 'Travel',
    },
    {
      displayName: 'Sport Analysts',
      categoryValue: 'sports',
    },
    {
      displayName: 'Education & Advice',
      categoryValue: 'Education & Advice',
    },
    {
      displayName: 'Content Creator',
      categoryValue: 'Content Creator',
    },
  ];

  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e) => {
      if (e.deltaY === 0) return;
      e.preventDefault();
      el.scrollTo({
        left: el.scrollLeft + e.deltaY,
        behavior: 'smooth',
      });
    };

    el.addEventListener('wheel', onWheel);
    return () => {
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  const scrollTabs = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = 150;
    el.scrollTo({
      left: el.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount),
      behavior: 'smooth',
    });
  };

  return (
    <div className="max-w-[1240px] mx-auto py-12">
      <div className="flex items-center gap-2">
        <button
          aria-label="Scroll left"
          className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
          onClick={() => scrollTabs('left')}
        >
          <ChevronLeft size={20} />
        </button>
        <div
          id="tabss"
          ref={scrollRef}
          className="flex overflow-x-auto space-x-3 px-2 scrollbar-hide"
          style={{
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabClick(tab.categoryValue)}
              className={`flex-shrink-0 px-5 py-2 text-sm rounded-[10px] transition-all duration-300 whitespace-nowrap
                ${activeTab === tab.categoryValue
                  ? 'bg-primary2 text-white'
                  : 'text-black border border-black hover:bg-gray-200'
                }`}
            >
              {tab.displayName}
            </button>
          ))}
        </div>
        <button
          aria-label="Scroll right"
          className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
          onClick={() => scrollTabs('right')}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {activeTab !== "All" && (
        <div className="flex justify-between gap-[20px] md:p-10 max-w-[1240px] mx-auto">
          <div className="flex ga-2 flex-wrap w-full">
            {/* Buttons row for small screens (justify-between), stacked for sm+ */}
            <div className="w-full mb-4 sm:mb-0 mt-4">
              <div className="flex gap-2 justify-between px-2 sm:px-0 w-full sm:block">
                <button
                  className="px-4 py-2 rounded-[100px] border border-[#F2F1F3] text-[#020103]  font-semibold text-sm bg-white  sm:border-[#F2F1F3] sm:text-[#020103]   sm:w-auto"
                  style={{ minWidth: '120px' }}
                >
                  Total: {data?.data?.length || 0}
                </button>
                <button
                  className="px-4 py-2 rounded-[100px] border border-[#F2F1F3] text-[#020103] font-semibold text-sm bg-white flex items-center justify-center gap-1 sm:hidden"
                  style={{ minWidth: '120px' }}
                  onClick={() => setShowMobileFilter(true)}
                >
                  Price
                  <ChevronDown size={18} className="ml-1" />
                </button>
      {/* Mobile Filter Modal */}
      {showMobileFilter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 sm:hidden"
          onClick={() => setShowMobileFilter(false)}
        >
          <Filter activeTab={activeTab} handlePriceRange={handlePriceRange} onClick={e => e.stopPropagation()} />
        </div>
      )}
              </div>
            </div>
            <Cards data={data} gapprop={'gap-[20px]'} widthprop="w-[275px]" heightprop="h-[382px]" imagewidth="w-[258px]" imageheight="h-[283px]" contentwidth="w-[258px]" contentheight="h-[81px]" />
          </div>
          {/* Filter component always visible on large screens */}
          <div className="hidden md:block">
            <Filter activeTab={activeTab} handlePriceRange={handlePriceRange} />
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoriesTabs;
