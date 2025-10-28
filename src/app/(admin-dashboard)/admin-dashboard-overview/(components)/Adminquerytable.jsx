'use client'

import React, { useState } from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Paginationcomp from '@/components/paginationcomp';
import { format } from 'date-fns';
import Link from 'next/link';
import { formatBookingDate } from '@/lib/formatBookingDate';



const Adminquerytable = ({faqsList}) => {

const tHead = ['Name', 'Subject', 'Date', 'Action']

  return (
      <div className="lg:w-[50%] flex justify-center">
        <div className=" shadow-md w-full shadow-gray-300 rounded-[30px] bg-white p-6" >
          {/* Header above table */}
          <div className="flex items-center justify-between mb-4 px-2">
            <span className="text-lg font-semibold text-gray-800">Recent Queries</span>
            <Link href={'/admin-dashboard-contactQueries'} className="text-[#ED47FF] text-sm font-medium hover:underline">View All</Link>
          </div>
          <Table>
                      <TableCaption className="text-black">{faqsList?.length <= 0 && 'No Recent Queries..'}</TableCaption>
                      <TableHeader>
                        <TableRow className="text-[#B5B7C0] text-[14px] font-[500]">
                          {tHead.map((head, i) => (
                            <TableHead key={i}>{head}</TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {faqsList?.map((cell, i) => (
                          <TableRow key={i} className="h-[60px] text-black">
                            
                            <TableCell>{cell?.name}</TableCell>
                            <TableCell>{cell?.question}</TableCell>
                            <TableCell>{formatBookingDate(cell?.createdAt)}</TableCell>
                            <TableCell><button className='bg-[#fff] text-black border border-gray-200 px-2 py-1 rounded-[8px]'>View</button></TableCell>
                            
                            {/* <TableCell>
                              {activeTab === 'Completed' ? (
                                <button className="px-3 py-1 rounded bg-[#16C09861] text-[#008767] text-xs font-semibold border-2 border-[#00B087] w-[97px] h-[29px]">
                                  Done
                                </button>
                              ) : cell?.allowToJoin ? (
                                <button  className="px-3 py-1 rounded bg-[#ED47FF] text-white text-xs font-semibold border-2 border-[#ED47FF] w-[97px] h-[29px]">
                                  Join
                                </button>
                              ) : (
                                <button className="px-3 py-1 rounded bg-gray-300 text-black text-xs font-semibold border-2 border-black w-[97px] h-[29px]">
                                  Upcoming
                                </button>
                              )}
                            </TableCell> */}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
         
        </div>
      </div>
     )
}

export default Adminquerytable