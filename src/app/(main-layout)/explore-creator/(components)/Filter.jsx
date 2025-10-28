'use client'


import React, { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react';
import Checkboxcomponent from '@/components/ui/Checkboxcomponent';
import Radiocomponent from '@/components/ui/Radiocomponent';

const Filter = ({ activeTab,handlePriceRange }) => {
  const [category, setcategory] = useState("");
  const [price, setprice] = useState([]);
  const [iscategoryOpen, setIscategoryOpen] = useState(true);
  const [ispriceOpen, setispriceOpen] = useState(true);
  useEffect(() => {
    console.log("Selected Category:", category);
  }, [category]);

  useEffect(() => {
    handlePriceRange(price)
  }, [price]);



  return (
    <div className='place-items-end py-8  text-black'>

      <div className='w-[364px]  bg-white-100 p-4   z-50 shadow-2xl border-2 border-black-100 rounded-[10px] '>
        <div className='flex justify-between items-center  mb-2'>
          <h3>Filters</h3>
          <h3 className='underline'>Clear All</h3>
        </div>
        <hr />
        <div >
          <div onClick={() => setispriceOpen(!ispriceOpen)} className='cursor-pointer flex justify-between items-center px-1 bg-white mt-2'>
            <h3>Price</h3>
            {ispriceOpen ? <ChevronUp /> : <ChevronDown />}
          </div>

          {ispriceOpen && <Checkboxcomponent value={price} onChange={setprice} />}
        </div>


      </div>






    </div>
  )
}

export default Filter