'use client'

import React, { useEffect } from 'react'
import { Headersection } from './(components)/headersection'
import { CTA } from '@/components'
import CategoriesTabs from './(components)/CategoriesTabs'
import { useState } from 'react';
import Marqueing from '@/components/Marqueing'
import Creatorssection from './(components)/Creatorssection'
import { useGetAllCreators, useGetExploreCreators } from './queries'



const ExploreCreators = () => {

  const [activeTab, setActiveTab] = useState('All');
  const [priceRange, setPriceRange] = useState([]);
  const [headerTab, setHeaderTab] = useState(null); // null = use default header
  const { mutate: fetchCreators, isPending, error, data } = useGetAllCreators();
  const { data: exploreCreators, isPending: exploring } = useGetExploreCreators();
  console.log(exploreCreators, "explore walay creators");

  const handleTabClick = (tab) => {
    if (tab === 'All') setPriceRange([]);
    setActiveTab(tab);
    console.log(tab, "Active Tab");
    setHeaderTab(tab !== 'All' ? tab : null);
  };

  const handlePriceRange = (price) => {
    setPriceRange(price);
  };

  useEffect(() => {
    const payload = {
      ...(activeTab && activeTab !== 'All' && { category: activeTab }),
      ...(priceRange.length > 0 && { priceRanges: priceRange }),
    };

    fetchCreators(payload);
  }, [activeTab, priceRange]);

  return (
    <div>
      <Headersection activeTab={headerTab} />
      <Marqueing />
      <CategoriesTabs data={data} handlePriceRange={handlePriceRange} activeTab={activeTab} onTabClick={handleTabClick} />

      {/* Categories Section */}

      {activeTab == "All" && <Creatorssection data={data} heading="Featured Creators" para="Talk directly with experts, mentors, and creators in a seamless and
            interactive way. Join CALLIFY today!"   />}


      {/* {activeTab == "All" && <Creatorssection data={data} heading="Top Rated" para="Talk directly with experts, mentors, and creators in a seamless and
            interactive way. Join CALLIFY today!"   />} */}



      {activeTab == "All" && <Creatorssection data={data} heading="Top Creators" para="Talk directly with experts, mentors, and creators in a seamless and
            interactive way. Join CALLIFY today!"   />}




      <CTA />




    </div>
  )
}

export default ExploreCreators