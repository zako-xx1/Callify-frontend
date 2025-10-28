'use client'

import React, { useState } from 'react'
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  getKeyValue,
  Pagination,
} from "@heroui/react";
import Paginationcomp from '@/components/paginationcomp';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';



const DashboardTable = ({ data, activeTab, handleActiveTab }) => {
  const router = useRouter()
  const tabs = ['Upcoming', 'Completed'];
  const rows = data?.data?.map((booking, index) => {
    // Calculate if booking is upcoming, can be joined, or is completed
    const now = new Date();
    const startTime = new Date(booking.startTime);
    const endTime = new Date(booking.endTime);

    // Determine status based on time and allowToJoin flag
    let status;
    if (endTime < now) {
      status = "Done";
    } else if (booking.allowToJoin && startTime <= now) {
      status = "Join";
    } else {
      status = "Upcoming";
    }

    return {
      key: booking._id,
      name: booking.userId.name || "Not specified",
      role: booking.creatorId.name || "Not specified",
      callDuration: `${booking.durationMinutes} Minutes`,
      bookingDate: format(new Date(booking.startTime), "d MMM yyyy, h:mm a"),
      country: booking.creatorId.country || "Not specified",
      status: status,
      channelName: booking.channelName, // Store this for Join functionality
      allowToJoin: booking.allowToJoin
    };
  }) || [];

  const columns = [
    {
      key: "name",
      label: "User Name",
    },
    {
      key: "role",
      label: "Booking with",
    },
    {
      key: "callDuration",
      label: "Call Duration",
    },
    {
      key: "bookingDate",
      label: "Booking Date",
    },
    {
      key: "country",
      label: "Country",
    },
    {
      key: "status",
      label: "Booking Status",
    },
  ];

  const handleJoinCall = (bookingId) => {
    router.push(`/video-call/${bookingId}`);
  };

  return (
    <div className="">


      <div className="w-full mx-auto flex justify-center">

        <div className="overflow-x-auto shadow-md shadow-gray-300 rounded-[30px] bg-white p-6" >
          {/* Tabs */}
          <div className="mb-2 border-b-[4px] border-gray-200 flex w-full">
            <div className="flex w-fit relative">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleActiveTab(tab)}
                  className={`px-6 py-2 text-center font-semibold transition-colors duration-200 relative
                  ${activeTab === tab ? 'text-black' : 'text-gray-400'}`}
                  style={{ border: 'none', background: 'none' }}
                >
                  {tab}
                  <span
                    className={`block absolute left-0 right-0 -bottom-[4px] h-1 rounded-t-full transition-all duration-200
                    ${activeTab === tab ? 'bg-[#ED47FF]' : 'bg-transparent'}`}
                    style={{ width: '100%' }}
                  ></span>
                </button>
              ))}
            </div>
          </div>

          <Table aria-label="Example table with dynamic content" className="rounded-[30px]  min-w-[900px] w-[900px] overflow-x-auto">
            <TableHeader columns={columns}>
              {(column) => <TableColumn key={column.key} className="text-center text-gray-400 border-b-2 border-gray-200 pb-4">{column.label}</TableColumn>}
            </TableHeader>
            <TableBody>
              {/* {rows.map((item, idx) => (
                <TableRow
                  key={item.key}
                  className={
                    idx !== rows.length - 1
                      ? "border-b-2 border-gray-200 pb-4 align-middle"
                      : "pb-4 align-middle"
                  }
                >
                  {columns.map((column, colIdx) => (
                    <TableCell key={column.key} className="py-4 text-center">
                      {colIdx === columns.length - 1 ? (
                        <div className="flex justify-center gap-2">
                          {(() => {
                            if (item.status === "Done") {
                              return <button className="px-3 py-1 rounded bg-[#16C09861] text-[#008767] text-xs font-semibold border-2 border-[#00B087] w-[97px] h-[29px]">Done</button>;
                            } else if (item.status === "Join" || item.status === "Upcoming") {
                              return <button className="px-3 py-1 rounded bg-[#ED47FF] text-white text-xs font-semibold w-[97px] h-[29px]">{item.status}</button>;
                            } else if (item.status === "Upcoming") {
                              return <button className="px-3 py-1 rounded bg-gray-400 text-white text-xs font-semibold w-[97px] h-[29px]">{item.status}</button>;
                            }
                          })()}
                        </div>
                      ) : (
                        getKeyValue(item, column.key)
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))} */}
              {rows.map((item, idx) => (
                <TableRow
                  key={item.key}
                  className={
                    idx !== rows.length - 1
                      ? "border-b-2 border-gray-200 text-black pb-4 align-middle"
                      : "pb-4 align-middle"
                  }
                >
                  {columns.map((column, colIdx) => (
                    <TableCell key={column.key} className="py-4 text-black text-center">
                      {colIdx === columns.length - 1 ? (
                        <div className="flex justify-center gap-2">
                          {(() => {
                            // If booking is completed
                            if (item.status === "Done") {
                              return (
                                <button className="px-3 py-1 rounded bg-[#16C09861] text-[#008767] text-xs font-semibold border-2 border-[#00B087] w-[97px] h-[29px]">
                                  Done
                                </button>
                              );
                            }

                            // If booking is ready to join (allowToJoin is true)
                            if (item.allowToJoin) {
                              return (
                                <button
                                  className="px-3 py-1 rounded bg-[#ED47FF] hover:bg-[#E03AFF] text-white text-xs font-semibold w-[97px] h-[29px] transition-colors duration-200 cursor-pointer"
                                  onClick={() => handleJoinCall(item.key)}
                                >
                                  Join
                                </button>
                              );
                            }

                            // If booking is upcoming (not ready to join yet)
                            if (item.status === "Upcoming") {
                              return (
                                <button className="px-3 py-1 rounded bg-gray-400 text-white text-xs font-semibold w-[97px] h-[29px] cursor-not-allowed">
                                  Upcoming
                                </button>
                              );
                            }

                            // Fallback
                            return (
                              <button className="px-3 py-1 rounded bg-gray-300 text-gray-600 text-xs font-semibold w-[97px] h-[29px] cursor-not-allowed">
                                N/A
                              </button>
                            );
                          })()}
                        </div>
                      ) : (
                        getKeyValue(item, column.key)
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}



            </TableBody>
          </Table>

          <div className='justify-end flex mt-4'>
            <Paginationcomp />
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardTable
