'use client'
import React, { useState } from 'react'
import { useGetMyBookings } from './queries'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatBookingDate } from '@/lib/formatBookingDate'
import { useRouter } from 'next/navigation'
const Page = () => {
  const [activeTab, setActiveTab] = useState('Upcoming');
  const { data, error, refetch, isLoading } = useGetMyBookings({ status: activeTab })
  const router = useRouter()

  const handleActiveTab = (tab) => {
    setActiveTab(tab)
  }
  if (isLoading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
  if (error) return <div className="flex justify-center items-center h-screen text-red-500">Error loading bookings</div>;
  const tHead = ['User Name', 'Booking With', 'Call Duration', 'Booking Date', 'Country', 'Booking Status']
  const tabs = ['Upcoming', 'Completed'];

  const handleJoinCall = (bookingId) => {
    router.push(`/video-call/${bookingId}`);
  };

  return (
    <>
      {/* <DashboardTable data={data} handleActiveTab={handleActiveTab} activeTab={activeTab} /> */}
      <div className='px-10 h-screen main-box-shadow mt-10 mx-10 rounded-[10px]'>
        <div className="mb-10 border-b-[4px] border-gray-200 flex w-full">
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
        <Table>
          <TableCaption className="text-black">{data?.data?.length <= 0 && 'No Recent Bookings..'}</TableCaption>
          <TableHeader>
            <TableRow className="text-[#B5B7C0] text-[14px] font-[500]">
              {tHead.map((head, i) => (
                <TableHead key={i}>{head}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data?.data?.map((cell, i) => (
              <TableRow key={i} className="h-[60px] text-black">
                <TableCell>{cell?.userId?.name}</TableCell>
                <TableCell>{cell?.creatorId?.name}</TableCell>
                <TableCell>{cell?.durationMinutes} Mins</TableCell>
              <TableCell>{formatBookingDate(cell?.startTime)}</TableCell>
                <TableCell>{cell?.creatorId?.country}</TableCell>
                <TableCell>
                  {activeTab === 'Completed' ? (
                    <button className="px-3 py-1 rounded bg-[#16C09861] text-[#008767] text-xs font-semibold border-2 border-[#00B087] w-[97px] h-[29px]">
                      Done
                    </button>
                  ) : cell?.allowToJoin ? (
                    <button onClick={()=>handleJoinCall(cell?._id)} className="px-3 py-1 rounded bg-[#ED47FF] text-white text-xs font-semibold border-2 border-[#ED47FF] w-[97px] h-[29px]">
                      Join
                    </button>
                  ) : (
                    <button className="px-3 py-1 rounded bg-gray-300 text-black text-xs font-semibold border-2 border-black w-[97px] h-[29px]">
                      Upcoming
                    </button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

    </>
  )
}

export default Page