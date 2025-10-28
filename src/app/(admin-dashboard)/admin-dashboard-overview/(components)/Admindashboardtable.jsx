'use client'

import React, { useState } from 'react'
import Paginationcomp from '@/components/paginationcomp';
import { format } from 'date-fns';
import Link from 'next/link';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatBookingDate } from '@/lib/formatBookingDate';

const Admindashboardtable = ({creatorsList}) => {

  const tHead = ['Name', 'Category', 'Email', 'Status']

  // Static data for table rows
  const rows = [
    {
      key: '1',
      name: 'John Doe',
      role: 'Fitness Coach',
      status: 'Join',
      callDuration: '30 Minutes',
    },
    {
      key: '2',
      name: 'Jane Smith',
      role: 'Yoga Instructor',
      status: 'Upcoming',
      callDuration: '45 Minutes',
    },
    {
      key: '3',
      name: 'Mike Johnson',
      role: 'Nutritionist',
      status: 'Done',
      callDuration: '60 Minutes',
    },
    {
      key: '4',
      name: 'Emily Brown',
      role: 'Therapist',
      status: 'pending',
      callDuration: '30 Minutes',
    },
    {
      key: '5',
      name: 'Chris Lee',
      role: 'Life Coach',
      status: 'active',
      callDuration: '20 Minutes',
    },
  ];

  const columns = [
    {
      key: "name",
      label: "Name",
    },
    {
      key: "role",
      label: "Category",
    },
    {
      key: "status",
      label: "Status",
    },
    {
      key: "callDuration",
      label: "Action",
    },
  ];




  return (
      <div className="shadow-md lg:w-[50%] h-auto  w-full  shadow-gray-300 rounded-[30px] bg-white p-6" >
        {/* Header above table */}
        <div className="flex items-center justify-between mb-4 px-2">
          <span className="text-lg font-semibold text-gray-800">Recent Creators</span>
          <Link href={'/admin-dashboard-creators'} className="text-[#ED47FF] text-sm font-medium hover:underline">View All</Link>
        </div>

        <Table >
          {/* <TableCaption className="text-black">{data?.data?.length <= 0 && 'No Recent Bookings..'}</TableCaption> */}
          <TableHeader>
            <TableRow className="text-[#B5B7C0] text-[14px] font-[500]">
              {tHead.map((head, i) => (
                <TableHead key={i}>{head}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {creatorsList?.map((cell, i) => (
              <TableRow key={i} className="h-[60px] text-black">
                <TableCell className="">{cell?.name}</TableCell>
                <TableCell>{cell?.category}</TableCell>
                <TableCell>{cell?.email}</TableCell>

                <TableCell><button className={`${cell?.creatorProfileStatus == 'pending' ? 'text-[#854D0E] bg-[#FEF9C3]': cell?.creatorProfileStatus == 'rejected' ? 'text-[#991B1B] bg-[#FEE2E2]':'bg-[#DCFCE7] text-[#166534]'}  rounded-[20px] px-4 py-1`}>{cell?.creatorProfileStatus}</button></TableCell>
                {/* <TableCell>{formatBookingDate(cell?.startTime)}</TableCell> */}

                {/* <TableCell  className="flex gap-2 text-center "><button className='bg-[#fff] border text-black px-2 py-1 rounded-[8px]'>View</button></TableCell> */}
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
        {/* <Table aria-label="Example table with dynamic content" className="rounded-[30px] w-full min-w-[800px] max-w-[1072px] overflow-hidden" style={{ width: '1072px' }}>
            <TableHeader columns={columns}>
              {(column) => <TableColumn key={column.key} className="text-center text-gray-400 border-b-2 border-gray-200 pb-4">{column.label}</TableColumn>}
            </TableHeader>
            <TableBody>
              {rows.map((item, idx) => (
                <TableRow
                  key={item.key}
                  className={
                    idx !== rows.length - 1
                      ? "border-b-2 border-gray-200 pb-4 align-middle"
                      : "pb-4 align-middle"
                  }
                >
                  {columns.map((column) => (
                    <TableCell key={column.key} className={column.key === "name" ? "py-4 text-left min-w-[180px]" : "py-4 text-center"}>
                      {column.key === "name" ? (
                        <div className="flex items-center gap-3 h-[36px]">
                          <img src="/profile.png" alt="Profile" className="w-9 h-9 rounded-full object-cover" style={{ display: 'block' }} />
                          <span className="font-medium text-[15px] leading-[36px]">{item.name}</span>
                        </div>
                      ) : column.key === "status" ? (
                        item.status === "pending" ? (
                          <button className="px-3 py-1 rounded-[9999px] bg-[#FEF9C3] text-[#854D0E] text-xs font-semibold w-[97px] h-[29px]">Active</button>
                        ) : (
                          <button className="px-3 py-1 rounded-[9999px] bg-[#DCFCE7] text-[#166534] text-xs font-semibold w-[97px] h-[29px]" disabled>Pending</button>
                        )
                      ) : column.key === "callDuration" ? (
                        <div className="flex flex-col items-center gap-2">
                          <button className="px-3 py-1 rounded bg-[#ED47FF] text-white text-xs font-semibold w-[97px] h-[29px]">Action</button>
                          <button className="px-3 py-1 rounded bg-[#fef7ff] text-black text-xs font-semibold w-[97px] h-[29px]">View</button>
                        </div>
                      ) : (
                        getKeyValue(item, column.key)
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}




            </TableBody>
          </Table> */}

      </div>
  )
}

export default Admindashboardtable